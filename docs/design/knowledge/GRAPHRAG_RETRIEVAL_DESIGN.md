# GraphRAG retrieval and learning paths

[4B contracts](KNOWLEDGE_AND_LEARNING_TECHNICAL_DESIGN.md) · [schema and queries](NEO4J_GRAPH_SCHEMA_AND_CYPHER.md) · ADR-010 · `FR-CD-006` through `FR-CD-014`, `FR-AT-008`, `FR-AT-011`, `FR-EO-006`, `FR-EO-007` · [G1–G4](KNOWLEDGE_AND_LEARNING_TEST_SPECIFICATION.md).

## FastAPI to Neo4j to grounded answer

Propose `ai-server/app/graph/{gateway,traverse,evidence,paths}.py`. Inject one engine for a pinned revision. No graph credential in prompts. Use the existing Nest knowledge scope and verify callbacks.

```python
class GraphReader(Protocol):
    async def expand(self, scope: GraphScope, frontier: list[str],
                     relation: Relation, budget: GraphBudget) -> EdgePage: ...

async def augment(ctx: RunContext, seeds: list[ConceptRef],
                  ranked: EvidenceSet) -> GraphEvidence: ...
def order(nodes: set[str], required_pairs: set[tuple[str, str]]) -> OrderResult: ...
async def propose(ctx: RunContext, goal: Goal, evidence: GraphEvidence,
                  profile: LearningSnapshot) -> PathProposal: ...
```

`GraphScope{scopeRef,epoch,graphRev,unitRefs,allowedKinds}` comes from authority. `EdgePage{rows:[{fromId,toId,edgeId,supportId}],complete}` requires verified cardinality. `GraphEvidence{engine,graphRev,chains:[{conceptRefs,edgeRefs,supportRefs,anchorRefs}],addedChunkRefs,complete,reasons[]}` is private. Incomplete reasons include unknown coverage, stale, truncated, contradiction and unavailable. Render a generic limitation if a reason could leak protected structure.

1. Link up to three reviewed seeds from the question, checked lesson concept mapping or ranked passages. Disambiguate conflicting taxonomy namespaces. Require independent evidence for inferred prerequisites. No graph lookup based on an unverified learner claim alone.
2. Resolve allowed support IDs from scoped units and a revision-specific projection inventory. Precompute per-node counts by relation, visibility and revision during publication, with coverage flags for unresolved requirements. Bound the union before a request. Use one-hop parameterized Cypher on the general path. For a verified small, wholly authorized component use the multi-hop template to return actual chains directly. Never seed from hidden titles. Do not disclose missing private dependencies.
3. Validate each returned edge against the pinned approved assertion and exact current source. Map support anchors to permitted [chunks](INGESTION_PIPELINE_DESIGN.md) via the reverse span index. Fetch original spans even when absent from both top lists. The graph establishes association and direction, the reviewed source supports the educational claim. Missing text means no supported explanation of that hop.
4. Prioritize complete mandatory chains, then useful reviewed optional context. Within class rank by `seedScore × 0.8^hops × min(reviewedConfidenceBps)/10000`, tie by ordered edge IDs. This provisional ranking cannot remove an obligation. Merge exact duplicates with [hybrid retrieval](HYBRID_RAG_TECHNICAL_DESIGN.md) and reserve room within eight for a complete supporting chain. Keep the direct answer span when available. If a chain cannot fit, qualify the response and omit unsupported claims.
5. Recheck all dependencies before dispatch, output and navigation. Generate a checked claim per hop with resolvable citations and a separate advice statement. Suppress whole dependent conclusions if an intermediate source disappears. Record graph revision, engine, template, permitted proof IDs, new evidence IDs, timing and outcome in restricted evaluation fixtures. No raw prompts or traversals containing denied nodes.

### Shared traversal budget

Use a request-wide counter for ≤200 distinct nodes and ≤500 edge contributions, including lesson lookups, with ≤4 hops from a seed and ≤750 ms warm p95 traversal target inside the independent 4 s retrieval target. Check remaining wall deadline and graph counters before each query. Cap actual database work via indexed bounded components, cardinality checks, transaction timeout and cancellation. Count repeated expansions against work limits. Refuse excessive fan-out before enumeration. Never infer completeness from LIMIT.

```text
frontier = unique checked seeds at depth zero
while frontier:
    deduplicate by node and relation, keeping minimum distance
    if coverage unknown, unresolved or disputed: flag incomplete
    compare sealed expected eligible counts and remaining budget
    at depth four require verified absence of further mandatory edges
    if more needed beyond any cap: flag truncated and stop expansion
    read authorized edges using Cypher, check count, IDs, support and epoch
    record all dependency pairs even if a destination was already visited
    enqueue only unexpanded prerequisites at depth+1
reverse each required pair to base -> advanced, collapse parallel supports
compute indegrees over all included concepts
pop zero-indegree nodes by stable ID, decrement dependents, repeat
if emitted count differs from node count: reject cycle
if incomplete or missing mandatory support: never certify feasible
```

Depth-four back edges can conservatively yield incomplete. A DFS stack identifies actual cycles for diagnostics. The full publisher DAG check is independent. Use separate accounting for optional relations. Optional, related and NEXT links cannot fill required edges. On Neo4j outage a verified same-revision adjacency response is explicitly labeled. Without either engine, ordinary search may continue with no graph conclusion.

### A contribution ordinary retrieval misses

Synthetic fixture, with a verified direct timer explanation. Freeze the ordinary hybrid result set so neither prerequisite source is in it.

| Template result in graph revision 12 | Source-backed consequence |
| --- | --- |
| `stale_closure → closure` by `proof_101` | The instructor connects the timer callback to a closure at 07:25–07:43. |
| `closure → lexical_scope` by `proof_102` | A course prerequisites sheet, page 3, explicitly requires lexical scope before closures. It never uses the word “timer”. |
| `lesson_09 → lexical_scope` by `proof_103` | A permitted lesson offers the scope exercise on page 6. |

FastAPI passes `stale_closure` to template 2, resolves both proofs and uses template 4 to find the lesson. A supported answer can explain that the lesson uses a closure (07:25), that the prerequisites sheet points to lexical scope (p. 3), then suggest the existing scope exercise (p. 6). Ordinary retrieval could explain the timer but lacked evidence for the two-step recommendation. Keep the timer explanation and first edge on distinct anchors if measuring both hops as additions. Withdraw `proof_102`. With no independent support the chain disappears immediately. With approved `proof_104` from another sheet it survives with that citation only. Test both. This fixture illustrates the mechanism. Acceptance requires actual reviewed course paths and live FastAPI → Neo4j → evidence → validated response under separate authorization.

## From a goal to an accepted path

Nest `nest-server/src/learning/{paths.controller,paths.service}.ts` owns MOD-02 plan history. Persist `Plan(planRef,owner,title,activeVersion,state,updatedAt)` indexed by owner + updatedAt, `PlanVersion(planRef,version,goal,strictConstraints,graphRev,manifestRef,steps,priceSnapshot,evidenceRefs,acceptedAt)` and `Proposal(proposalRef,owner,baseVersion,digest,changes,expiresAt,state)`. Unique version per plan. Index dependencies for invalidation. Keep learner overlays out of Neo4j.

1. Expand the goal to reviewed skills and concepts. Partition into evidenced, self-reported, unknown and gaps using [Nest learning evidence](ADAPTIVE_TUTOR_TECHNICAL_DESIGN.md). Avoid repeating demonstrated work by marking a prerequisite satisfied with its evidence, never silently dropping it. Offer a diagnostic when unknown. A declared lack is distinct from missing information.
2. Obtain mandatory closure and prerequisite-first order. For each uncovered requirement, consider authorized existing resources first. Filter by current availability, language, level, exclusions, cost and time including total budget. Require verified coverage and order inside courses too. Use integer minor units and one comparable currency. Price each distinct new course once. Account for remaining effort on owned lessons.
3. Trial deterministic bounded search over at most 20 eligible resources, ≤200 partial plans within remaining deadline. Branch on the first uncovered dependency. Prefer owned, more uncovered requirements covered, lower added cost, lower time, less overlap, then ID. Prune violated constraints. Keep the best complete plan by that ordering. Distinguish proven infeasible from unknown or search exhausted. Show gaps, inferred readiness, alternatives requiring explicit constraint changes and reasons. Validate complete closure again on the selected plan. No enrollment gate or purchase authority.
4. Return `{proposalRef,baseVersion,goal,steps:[{conceptRef,requires[],lessonId?,courseId?,basis,proofRefs[]}],costMinor,currency,minutes,coverage,limitations[],changes[]}`. Provide a readable ordered list alongside graph data. For example an owned 20-minute scope lesson followed by 30 minutes of closures costs zero additional units. A 40-minute total limit fails. Offer partial study with a 10-minute gap or ask about extending time.
5. Nest checks a proposed snapshot through POST private `/learning/path-proposals`, bound task and plan owner, returning `{proposalRef,digest,version}` for a **pending** valid proposal only. Use direct authenticated Nest POST `/learning/paths/decisions` with `{proposalRef,digest,baseVersion,choice:accept|reject}` and exact public confirmation to save or revise. Apply 4A action controls for sensitive changes. Return `{planRef?,version,state}`. Recheck ownership, current dependencies, grants, coverage, constraints, prices, expiry and base version under conditional write. Changed terms require a new diff. Rejection preserves the prior version.
6. GET `/learning/paths/:id` returns current authorized steps with stale/blocked flags, history references and refreshed prices. GET `/learning/paths` returns a paged list for this owner. PATCH `/learning/paths/:id` with `{version,title}` renames one path. DELETE with If-Match and direct confirmation excludes that path and schedules cleanup. Preserve other plans and learning evidence. Return the new version and state for both commands. Support resume and progress overlays separately. Assessments can trigger advice. Changes to order, required resources, target, budget or effort require learner acceptance. Protect historical content on every reopen. Multiple optimized paths remain `FR-CD-015` follow-up.
