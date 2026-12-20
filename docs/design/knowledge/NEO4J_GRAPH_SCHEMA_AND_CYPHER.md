# Reviewed graph schema and Cypher

[Service boundary](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · ADR-010/011 · `FR-CD-006`–`FR-CD-010`, `BR-CD-014`, `FR-KI-010`, `FR-KI-019`, `FR-AT-008` · [G1–G3](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md). Neo4j Community is the primary query implementation. [GraphRAG](GRAPHRAG_RETRIEVAL_DESIGN.md) defines how its results change the answer.

## One canonical publisher

Propose `ai-server/app/graph/{extract,resolve,publish,project,cypher}.py`, fixed templates in `app/graph/queries/*.cypher` and `nest-server/src/knowledge/graph-review.service.ts`. MOD-11 proposes observations. Only MOD-02 publishes a reviewed canonical revision in private SQLite. Nest owns reviewer authorization, visibility and the live manifest. A projection cannot publish edits.

| Record and key | Required data and indexes |
| --- | --- |
| `graph_revision(rev)` | parent, taxonomyRev, manifest candidate, digest, status staged/sealed/retired, publisher and time |
| `node(rev,id)` | kind, canonical name, language, namespace, optional catalogue ref and version, visibility unit. Index kind + catalogue ref within revision. |
| `alias(rev,namespace,language,normalized,id)` | display, basis, review. Multiple IDs can share a spelling. Index leading four fields. |
| `assertion(rev,edgeId)` | fromId, type, toId, strength, qualifiers, reviewRef, conflict and completeness flags. Unique semantic tuple. Index both endpoints by revision and type. |
| `support(rev,edgeId,supportId)` | unitRef, sourceRef, revision, anchorRef, method, extractorRev, confidenceBps 0–10000, reviewState, reviewerRef, reviewedAt. Index source + revision and unit + edge. |
| `projection(rev,engine)` | expected counts, digest, load status, watermark, verifiedAt. Match exact canonical snapshot before routing. |

Enforce same-revision endpoint FKs and support FK. Keep stable IDs across unchanged concepts. Generate educational IDs in a namespace, bind curriculum IDs to Nest references. Never use database-internal IDs. `(rev,id)` is the identity of a Neo4j `:Entity` with one additional type label. No student state, vectors, grades or personal goals here.

| Direction | Meaning and properties |
| --- | --- |
| Course → HAS_SECTION → Section → HAS_LESSON → Lesson | Current curriculum containment with position, catalogue version and authorized source |
| Lesson or Course → TEACHES → Concept | Reviewed instructional coverage with level and outcome |
| Concept → BUILDS → Skill, Skill → SUPPORTS → Goal | Competency and generic outcome, never an individual mastery assertion |
| Lesson → USES → Technology | Reviewed tool or framework. Related names are insufficient. |
| Concept → REQUIRES → Concept | Advanced to foundational. `strength=mandatory` or `recommended`. Unknown remains unresolved. |
| Concept → RELATED_TO → Concept, Lesson → NEXT → Lesson | Store symmetric association once by ID order and read either direction. NEXT conveys progression only. |

Represent each reviewed **contribution** by a typed relationship with `rev,edgeId,supportId,unitRef,sourceRef,sourceVersion,anchorRef,method,confidenceBps,reviewState,reviewRef,strength` and relevant qualifiers. Two independent sources create two parallel relationships for one assertion. Count contributions toward traversal limits but deduplicate semantic edges for ordering. Enforce required properties, endpoint labels, consistent strength, unique support IDs per revision and no dangling or self dependencies in the publisher before loading. Compare sorted canonical tuples, including all support fields, after read-back.

Proposed publisher operations in `app/graph/publish.py` and `project.py` consume immutable inputs. Only the designated publisher assignment can write. The graph reader in [GraphRAG](GRAPHRAG_RETRIEVAL_DESIGN.md) receives no writer interface.

```python
def resolve(mention: Mention, vocabulary: Vocabulary) -> LinkDecision: ...
def validate_dag(assertions: list[Assertion]) -> ValidationReport: ...
async def publish(ctx: JobContext, base: int, approved: list[Observation],
                  exclusions: Watermark) -> SealedRevision: ...
async def project(ctx: JobContext, snapshot: SealedRevision,
                  engine: Engine) -> ProjectionReceipt: ...
```

`Observation{observationRef,subjectRef,predicate,objectRef,strength,sourceRef,revision,unitRef,anchorRef,method,confidenceBps,reviewRef}` binds the entire reviewed tuple. `SealedRevision{rev,parent,digest,nodeCount,edgeCount,supportCount}` is immutable. `ProjectionReceipt{engine,rev,digest,watermark,verifiedAt}` requires read-back. A parent conflict, review mismatch or missed delta rejects publication.

### From mention to assertion

1. Read Nest curriculum structure and reviewed taxonomy first. Then extract controlled phrases such as “before closures, understand lexical scope” from [mapped spans](INGESTION_PIPELINE_DESIGN.md). Preserve the exact supporting offsets, direction, modal verbs and negation. Optional admitted schema-only extraction can propose `{subjectSpan,predicate,objectSpan,strength,anchorRef,confidenceBps}`. Reject nonexistent spans, invented endpoints, unrelated or malicious claims.
2. Normalize alias keys with Unicode NFC, case folding and whitespace handling while retaining original spelling, code punctuation, locale and namespace. JS may resolve to JavaScript in a reviewed web taxonomy. Java, JavaScript and an ambiguous “scope” stay separate. Exact unambiguous alias wins. Fuzzy similarity suggests review only. Store unresolved mentions. Merges require redirected stable IDs, review of affected edges and cycle validation in a new revision.
3. Track proposed, disputed, approved, rejected and withdrawn per support. Confidence sorts review work only. Require evidence and designated approval for mandatory edges, including direction. Disagreement about direction or strength blocks the affected closure until reviewed. Nest POST `/knowledge/graph/reviews` with `{observationRef,revision,decision,strength,anchorRef,version}` returns `{reviewRef,version,state}` after verifying scope and exact source. Decisions approve, reject or dispute. No model decision.
4. Build immutable revision, validate full mandatory DAG offline with Kahn's algorithm and report remaining cycles using a DFS recursion stack. Do not quarantine a diamond as a cycle. Stage both projections in batches, check counts, digests, indexes, permitted sample paths and exclusion watermark. Record missing projections as unavailable. For the lean profile rebuild Neo4j on demand from the same revision before use. A stale engine cannot substitute an older answer. Rebuild affected assertions and dependent paths after change.

## Cypher templates

Proposed syntax follows [Neo4j constraints](https://neo4j.com/docs/cypher-manual/current/constraints/managing-constraints/). Pin and test the actual Community release later. Separate projection writer from a fixed read transaction interface. Use loopback, authenticated private driver, bounded pool, query timeout and allowlisted templates. Never accept Cypher or dynamic labels from a model. Do not assume driver read mode enforces privileges. Restrict database access and block untrusted query execution.

```cypher
CREATE CONSTRAINT entity_revision IF NOT EXISTS
FOR (n:Entity) REQUIRE (n.rev, n.id) IS UNIQUE;
CREATE INDEX entity_kind IF NOT EXISTS
FOR (n:Entity) ON (n.rev, n.kind);
CREATE INDEX dependency_support IF NOT EXISTS
FOR ()-[r:REQUIRES]-() ON (r.rev, r.supportId);
CREATE INDEX dependency_source IF NOT EXISTS
FOR ()-[r:REQUIRES]-() ON (r.rev, r.sourceRef, r.sourceVersion);
```

For reads below `$rev` is pinned. `$nodes` and `$supports` are current permitted ID arrays from checked unit membership, further restricted to the bounded request slice. `$take` never exceeds remaining edge budget. All endpoints, support revisions, strengths and state must match the sealed inventory. Use the [frontier protocol](GRAPHRAG_RETRIEVAL_DESIGN.md) for general execution. Variable-path templates run only on prevalidated small components whose entire reachable expansion including parallel contributions fits the budget. A final LIMIT alone cannot bound traversal. For larger or mixed-visibility components use iterative one-hop reads with predicates before returning anything. Never reveal counts or titles of hidden records.

### 1. Course to taught concepts

```cypher
MATCH p=(c:Entity:Course {rev:$rev,id:$course})
  -[:HAS_SECTION]->(:Section)-[:HAS_LESSON]->(l:Lesson)-[:TEACHES]->(x:Concept)
WHERE all(n IN nodes(p) WHERE n.rev=$rev AND n.id IN $nodes)
  AND all(r IN relationships(p) WHERE r.rev=$rev AND r.supportId IN $supports
          AND r.reviewState='approved')
RETURN l.id AS lesson, x.id AS concept,
       [r IN relationships(p) | r.supportId] AS proof
ORDER BY lesson, concept, proof LIMIT $take
```

### 2. Multi-hop prerequisite evidence

```cypher
MATCH p=(x:Entity:Concept {rev:$rev,id:$seed})-[:REQUIRES*1..4]->(y:Concept)
WHERE all(n IN nodes(p) WHERE n.rev=$rev AND n.id IN $nodes)
  AND all(r IN relationships(p) WHERE r.rev=$rev AND r.supportId IN $supports
          AND r.strength='mandatory' AND r.reviewState='approved')
RETURN [n IN nodes(p) | n.id] AS chain,
       [r IN relationships(p) | r.supportId] AS proof, length(p) AS hops
ORDER BY hops, chain, proof LIMIT $take
```

### 3. Construct the learning path's dependency rows

Call per frontier. Return all permitted prerequisite pairs and their proofs, including converging branches. Preserve isolated seeds from the verified input. Python computes the global prerequisite-first order over the union. Sorting paths by length alone fails on shared dependencies.

```cypher
UNWIND $frontier AS id
MATCH (advanced:Entity:Concept {rev:$rev,id:id})-[r:REQUIRES]->(base:Concept)
WHERE advanced.id IN $nodes AND base.rev=$rev AND base.id IN $nodes
  AND r.rev=$rev AND r.supportId IN $supports AND r.reviewState='approved'
  AND r.strength='mandatory'
RETURN base.id AS beforeId, advanced.id AS afterId,
       r.edgeId AS edge, r.supportId AS proof
ORDER BY afterId, beforeId, proof LIMIT $take
```

### 4. Find lessons teaching a required concept

```cypher
MATCH (l:Entity:Lesson {rev:$rev})-[r:TEACHES]->(k:Concept {rev:$rev})
WHERE k.id IN $concepts AND k.id IN $nodes AND l.id IN $nodes
  AND r.rev=$rev AND r.reviewState='approved' AND r.supportId IN $supports
RETURN k.id AS concept, l.id AS lesson, r.supportId AS proof, r.anchorRef AS anchor
ORDER BY concept, lesson, proof LIMIT $take
```

### 5. Diagnose invalid mandatory cycles in a staging revision

```cypher
MATCH p=(c:Entity:Concept {rev:$rev,id:$seed})-[:REQUIRES*1..4]->(c)
WHERE all(n IN nodes(p) WHERE n.rev=$rev)
  AND all(r IN relationships(p) WHERE r.rev=$rev AND r.strength='mandatory')
RETURN [n IN nodes(p) | n.id] AS cycle,
       [r IN relationships(p) | r.edgeId] AS edges LIMIT 1
```

Publisher only, bounded component. A negative result cannot rule out longer cycles. Full canonical validation remains mandatory.

### 6. Remove withdrawn contributions from a shadow copy

```cypher
MATCH (:Entity {rev:$staging})-[r]->(:Entity {rev:$staging})
WHERE r.rev=$staging AND r.sourceRef=$source AND r.sourceVersion=$version
  AND r.supportId IN $withdrawn
WITH r, r.edgeId AS affected
DELETE r
RETURN affected, count(*) AS removed
```

Restrict to a new unpublished revision with bounded support batches. Never edit a sealed snapshot to publish a correction. Suppression is effective before copying. Reconcile surviving approved support per edge with canonical inventory, remove unsupported assertions and orphaned protected nodes, recompute completeness and digest, then activate. Purge obsolete physical copies separately. Replaying a removal yields zero additional deletions. An independent contribution retains its own attribution.

## Adjacency parity

Derived SQLite example, no second authoring API. One row per approved contribution, join back to the immutable support inventory for provenance.

```sql
CREATE TABLE adjacency(
  rev INTEGER NOT NULL, src TEXT NOT NULL, kind TEXT NOT NULL,
  dst TEXT NOT NULL, strength TEXT NOT NULL, edge_id TEXT NOT NULL,
  support_id TEXT NOT NULL, unit_ref TEXT NOT NULL,
  PRIMARY KEY(rev,support_id)
) STRICT;
CREATE INDEX outgoing ON adjacency(rev,src,kind,strength,dst,support_id);
CREATE INDEX incoming ON adjacency(rev,dst,kind,src,support_id);
```

Use connection-local permitted support and node tables, joined on both endpoints and support before selecting by revision, source, relationship and strength. Order identically to templates 3 and 4. Clear request tables on exit, including exceptions. Apply identical visited sets, caps, cycle checks and release gates. Compare chain IDs, proofs and authorized withdrawals with Cypher. SQLite-only evidence cannot satisfy ADR-010.
