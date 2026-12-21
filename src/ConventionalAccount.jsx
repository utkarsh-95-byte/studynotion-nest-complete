import { useEffect, useRef, useState } from "react"
import { useDispatch } from "react-redux"
import { Link, useSearchParams } from "react-router-dom"
import { request, useAction, useRemote } from "./services/conventionalAPI"
import { Categories, CourseStudio } from "./CourseStudio"
import { setUser } from "./slices/profileSlice"

const button = "blackButton disabled:opacity-50"
const input = "w-full rounded bg-richblack-800 p-3 text-richblack-5"
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })
const formatAmount = (amount) => money.format(amount / 100)
const objectId = (value) => typeof value === "string" && /^[a-f0-9]{24}$/.test(value)
const ref = (value) => typeof value === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value)
const version = (value) => Number.isSafeInteger(value) && value >= 0
const rows = (value, valid) => Array.isArray(value) && value.every(valid)
const course = (item) => objectId(item?._id) && typeof item.courseName === "string"
const cart = (data) => version(data?.version) && rows(data.lines, (line) => ref(line?.ref) && objectId(line.course))
const offer = (data) => ref(data?._id) && version(data.total) && data.total > 0 && data.currency === "INR" &&
  rows(data.lines, (line) => ref(line?.ref) && objectId(line.course) && typeof line.title === "string" &&
    version(line.amount) && line.amount > 0)
const order = (data) => offer(data) && version(data.version) &&
  ["pending", "captured", "failed", "expired"].includes(data.state) &&
  rows(data.refunds, (refund) => ref(refund?.key) && version(refund.amount))
const supportCase = (data) => ref(data?._id) && version(data.version) &&
  ["draft", "open", "investigating", "awaitingStudent", "escalated", "resolved", "closed"].includes(data.status) &&
  typeof data.summary === "string" && ["assigned", "queued"].includes(data.queue)
const profile = (data) => data?.success === true && objectId(data.user?._id) &&
  typeof data.user.firstName === "string" && ["Student", "Instructor", "Admin"].includes(data.user.accountType)

function Result({ result, refresh }) {
  if (!result) return <p role="status">Loading…</p>
  return result.error && <div role="alert"><p>{result.error}</p><button className={button} onClick={refresh}>Retry</button></div>
}

const enrollments = (data) => data?.success === true && rows(data.data, course) && (data.next === null || objectId(data.next))
function Learning() {
  const [cursor, setCursor] = useState(null)
  return <LearningPage key={cursor ?? "first"} cursor={cursor} onPage={setCursor} />
}

function LearningPage({ cursor, onPage }) {
  const { result, refresh } = useRemote("/account/enrollments" + (cursor ? "?cursor=" + cursor : ""), enrollments)
  if (!result?.data) return <Result result={result} refresh={refresh} />
  return <>
    {result.data.data.length === 0 && <p>No courses on this page.</p>}
    <ul className="grid gap-3">
      {result.data.data.map((item) => <li key={item._id} className="rounded bg-richblack-800 p-4">
        <Link className="text-yellow-25" to={"/courses/" + item._id}>{item.courseName}</Link>
      </li>)}
    </ul>
    {cursor && <button className={button} onClick={() => onPage(null)}>First page</button>}
    {result.data.next && <button className={button} onClick={() => onPage(result.data.next)}>Next page</button>}
  </>
}

const catalogue = (data) => data?.success === true && rows(data.data, course)
function Cart() {
  const [params] = useSearchParams()
  const requested = params.get("course")
  const [review, setReview] = useState(null)
  const [created, setCreated] = useState(null)
  const current = useRemote("/cart", cart)
  const courses = useRemote("/course/getAllCourses", catalogue)
  const { pending, error, run } = useAction()
  if (!current.result?.data) return <Result result={current.result} refresh={current.refresh} />
  const selected = current.result.data
  const candidate = courses.result?.data?.data.find((item) => item._id === requested)
  const labels = new Map((courses.result?.data?.data ?? []).map((item) => [item._id, item.courseName]))

  function edit(ids) {
    return run(async () => {
      current.update(await request("/cart", cart, { version: selected.version, courseIds: ids }))
      setReview(null)
      setCreated(null)
    })
  }

  return <div className="grid gap-4">
    {objectId(requested) && !selected.lines.some((line) => line.course === requested) &&
      <button className={button} disabled={pending} onClick={() => edit([...selected.lines.map((line) => line.course), requested])}>
        Add {candidate?.courseName ?? "selected course"}
      </button>}
    <ul className="grid gap-3">
      {selected.lines.map((line) => <li key={line.ref} className="flex items-center justify-between gap-3 rounded bg-richblack-800 p-4">
        <Link className="text-yellow-25" to={"/courses/" + line.course}>{labels.get(line.course) ?? "Open course details"}</Link>
        <button className={button} disabled={pending} onClick={() => edit(selected.lines.filter((entry) => entry !== line).map((entry) => entry.course))}>
          Remove
        </button>
      </li>)}
    </ul>
    {selected.lines.length === 0 && <p>Your cart is empty.</p>}
    {selected.lines.length > 0 && !review && <button className="yellowButton" disabled={pending} onClick={() => run(async () => {
      const quote = await request("/commerce/quotes", offer, { version: selected.version, entries: selected.lines.map((line) => line.ref) })
      setReview({ quote, key: crypto.randomUUID() })
      setCreated(null)
    })}>Review current prices</button>}
    {review && <section className="grid gap-3 rounded bg-richblack-800 p-4">
      <h2 className="font-semibold">Review checkout</h2>
      <ul>{review.quote.lines.map((line) => <li key={line.ref}>{line.title} · {formatAmount(line.amount)}</li>)}</ul>
      <p>Total {formatAmount(review.quote.total)}. Local simulation with no charge.</p>
      <div className="flex flex-wrap gap-3">
        <button className="yellowButton" disabled={pending} onClick={() => run(async () => {
          const next = await request("/commerce/orders", order, { quote: review.quote._id, key: review.key })
          setCreated(next._id)
          setReview(null)
        })}>Confirm simulated checkout</button>
        <button className={button} disabled={pending} onClick={() => setReview(null)}>Cancel</button>
      </div>
    </section>}
    {created && <Link className="text-yellow-25" to={"/account/orders/" + created}>Open simulated order</Link>}
    {error && <p role="alert">{error}</p>}
  </div>
}

const orders = (data) => rows(data, order)
function Orders() {
  const { result, refresh } = useRemote("/commerce/orders", orders)
  if (!result?.data) return <Result result={result} refresh={refresh} />
  return result.data.length ? <ul className="grid gap-3">{result.data.map((item) => (
    <li key={item._id} className="rounded bg-richblack-800 p-4">
      <Link className="text-yellow-25" to={"/account/orders/" + item._id}>
        {item.lines.map((line) => line.title).join(", ")}
      </Link>
      <p>{formatAmount(item.total)} · {item.state}</p>
    </li>
  ))}</ul> : <p>No simulated orders yet.</p>
}

function Order({ id }) {
  const path = "/commerce/orders/" + id
  const { result, refresh, update } = useRemote(path, order)
  const { pending, error, run } = useAction()
  const [refund, setRefund] = useState(null)
  if (!result?.data) return <Result result={result} refresh={refresh} />
  const record = result.data
  const remaining = record.lines.filter((line) => line.refunded !== true)
  const apply = (operation, body, done) => run(async () => {
    update(await request(path + operation, order, body))
    done?.()
  })
  function chooseRefund(selection, amount) {
    setRefund({ selection, amount, version: record.version, key: crypto.randomUUID() })
  }

  return <div className="grid gap-4">
    <p>Simulated order · {record.state} · {formatAmount(record.total)}</p>
    <Link className="text-yellow-25" to={"/account/support?order=" + id}>Ask support about this order</Link>
    <ul className="grid gap-3">{record.lines.map((line) => <li key={line.ref} className="rounded bg-richblack-800 p-4">
      <Link className="text-yellow-25" to={"/courses/" + line.course}>{line.title}</Link>
      <p>{formatAmount(line.amount)}{line.refunded === true ? " · Refunded" : ""}</p>
      {record.state === "captured" && line.refunded !== true &&
        <button className={button} disabled={pending || !!refund} onClick={() => chooseRefund(line.ref, line.amount)}>
          Review course refund
        </button>}
    </li>)}</ul>
    {record.state === "pending" && <div className="flex flex-wrap gap-3">
      <button className="yellowButton" disabled={pending} onClick={() => apply("/simulate", { outcome: "capture" })}>Simulate payment</button>
      <button className={button} disabled={pending} onClick={() => apply("/simulate", { outcome: "fail" })}>Simulate failure</button>
      <button className={button} disabled={pending} onClick={() => apply("/reconcile", {})}>Recover status</button>
    </div>}
    {record.state === "captured" && remaining.length > 0 && !refund && <button className={button} disabled={pending}
      onClick={() => chooseRefund("all", remaining.reduce((sum, line) => sum + line.amount, 0))}>
      Review refund for all remaining courses
    </button>}
    {refund && <section className="grid gap-3 rounded bg-richblack-800 p-4">
      <h2 className="font-semibold">Review simulated refund</h2>
      <p>{formatAmount(refund.amount)}. Completing the refund revokes access granted by the selected purchase.</p>
      <div className="flex flex-wrap gap-3">
        <button className="yellowButton" disabled={pending} onClick={() => apply("/refunds",
          { version: refund.version, selection: refund.selection, key: refund.key }, () => setRefund(null))}>Confirm simulated refund</button>
        <button className={button} disabled={pending} onClick={() => setRefund(null)}>Cancel</button>
      </div>
    </section>}
    {record.refunds.length > 0 && <p>Refunded {formatAmount(record.refunds.reduce((sum, entry) => sum + entry.amount, 0))}</p>}
    {error && <p role="alert">{error}</p>}
  </div>
}

const cases = (data) => rows(data, supportCase)
const orderEvidence = (item) => ref(item?.ref) && version(item.total) && version(item.refunded) &&
  item.refunded <= item.total && item.source === "simulator" && item.currency === "INR" &&
  ["pending", "captured", "failed", "expired"].includes(item.state)
const caseDetail = (data) => supportCase(data) && rows(data.events, (event) =>
  version(event?.seq) && ["owner", "operator"].includes(event.role) && typeof event.action === "string" &&
  (event.note === undefined || typeof event.note === "string")) &&
  (data.evidence === undefined || rows(data.evidence, orderEvidence))
const issues = ["policy", "payment", "price", "enrollment", "playback", "progress", "profile", "refund", "security", "other"]

function CaseList({ operator = false }) {
  const base = operator ? "/support/operator/cases" : "/support/cases"
  const { result, refresh } = useRemote(base, cases)
  const { pending, error, run } = useAction()
  const [summary, setSummary] = useState("")
  const [issue, setIssue] = useState("other")
  const [preview, setPreview] = useState(null)
  const [params] = useSearchParams()
  const evidence = params.get("order")
  return <div className="grid gap-4">
    {!operator && !preview && <form className="grid gap-3 rounded bg-richblack-800 p-4" onSubmit={(event) => {
      event.preventDefault()
      run(async () => {
        setPreview(await request("/support/drafts", supportCase, { issue, summary, orderRefs: ref(evidence) ? [evidence] : [] }))
      })
    }}>
      <label>Issue <select className={input} value={issue} onChange={(event) => setIssue(event.target.value)}>
        {issues.map((item) => <option key={item}>{item}</option>)}
      </select></label>
      <label>Summary <input className={input} required maxLength={1000} value={summary} onChange={(event) => setSummary(event.target.value)} /></label>
      <p>Leave out passwords and payment details.</p>
      <button className={button} disabled={pending}>Preview case</button>
    </form>}
    {preview && <div className="grid gap-3 rounded bg-richblack-800 p-4">
      <h2 className="font-semibold">Share with support</h2>
      <p>{preview.summary}</p>
      {ref(evidence) && <p>Includes the selected order.</p>}
      <div className="flex gap-3">
        <button className="yellowButton" disabled={pending} onClick={() => run(async () => {
          await request("/support/cases", supportCase, { draft: preview._id, version: preview.version, consent: true })
          setPreview(null)
          setSummary("")
          refresh()
        })}>Submit case</button>
        <button className={button} disabled={pending} onClick={() => setPreview(null)}>Cancel</button>
      </div>
    </div>}
    {error && <p role="alert">{error}</p>}
    {result?.data ? <ul className="grid gap-3">{result.data.map((item) => <li key={item._id} className="rounded bg-richblack-800 p-4">
      <Link className="text-yellow-25" to={"/account/" + (operator ? "assigned/" : "support/") + item._id}>{item.summary}</Link>
      <p>{item.status} · {item.queue}</p>
    </li>)}</ul> : <Result result={result} refresh={refresh} />}
    {result?.data?.length === 0 && <p>No cases to show.</p>}
  </div>
}

const operatorActions = {
  open: ["investigating", "escalated"],
  investigating: ["awaitingStudent", "escalated", "resolved"],
  awaitingStudent: ["investigating", "escalated"],
  escalated: ["investigating"],
  resolved: ["closed", "investigating"],
  closed: ["investigating"],
}
const eventLabels = {
  addEvidence: "Add evidence", confirmOutcome: "Confirm outcome", requestClose: "Request closure",
  requestReopen: "Request reopening", awaitingStudent: "Request information", investigating: "Investigate",
  escalated: "Escalate", resolved: "Resolve", closed: "Close",
}

function CaseDetail({ id, operator = false }) {
  const path = (operator ? "/support/operator/cases/" : "/support/cases/") + id
  const { result, refresh } = useRemote(path, caseDetail)
  const { pending, error, run } = useAction()
  const [note, setNote] = useState("")
  if (!result?.data) return <Result result={result} refresh={refresh} />
  const record = result.data
  const actions = operator ? operatorActions[record.status] ?? [] : ["addEvidence", "confirmOutcome", "requestClose", "requestReopen"]
  const confirmed = record.events.findLast((event) => event.role === "owner" && event.action === "confirmOutcome")
  return <div className="grid gap-4">
    <h2 className="text-xl font-semibold">{record.summary}</h2>
    <p>{record.status} · {record.queue}</p>
    {!!record.evidence?.length && <section className="rounded bg-richblack-800 p-4">
      <h3 className="font-semibold">Linked simulated orders</h3>
      <ul>{record.evidence.map((item) => <li key={item.ref}>
        {operator ? <span>Order status</span> : <Link className="text-yellow-25" to={"/account/orders/" + item.ref}>Order status</Link>}
        {" · "}{item.state} · {formatAmount(item.total)} · Refunded {formatAmount(item.refunded)}
      </li>)}</ul>
    </section>}
    <ol className="grid gap-3">{record.events.map((event) => <li key={event.seq} className="rounded bg-richblack-800 p-4">
      <p>{event.role} · {eventLabels[event.action] ?? event.action}</p>
      {event.note && <p>{event.note}</p>}
      {event.verification?.source === "simulated-refund" && <p>Verified full simulated refund.</p>}
    </li>)}</ol>
    <label>Note <input className={input} maxLength={1000} value={note} onChange={(event) => setNote(event.target.value)} /></label>
    <div className="flex flex-wrap gap-3">{actions.map((action) => <button key={action} className={button}
      disabled={pending || !note.trim() || (action === "resolved" && !confirmed)}
      onClick={() => run(async () => {
        const body = operator
          ? { version: record.version, to: action, note, evidence: action === "resolved" ? confirmed.seq : null }
          : { version: record.version, action, note }
        await request(path + (operator ? "/transitions" : "/events"), caseDetail, body)
        refresh()
        setNote("")
      })}>{eventLabels[action]}</button>)}</div>
    {error && <p role="alert">{error}</p>}
  </div>
}

function Profile({ user, onProfile }) {
  const [firstName, setFirstName] = useState(user.firstName ?? "")
  const [lastName, setLastName] = useState(user.lastName ?? "")
  const [saved, setSaved] = useState(false)
  const { pending, error, run } = useAction()
  const requestScope = useRef(null)
  useEffect(() => {
    const cancel = new AbortController()
    requestScope.current = cancel
    return () => cancel.abort()
  }, [])
  return <form className="grid max-w-lg gap-4" onSubmit={(event) => {
    event.preventDefault()
    setSaved(false)
    run(async () => {
      const signal = requestScope.current?.signal
      const result = await request("/account/profile", profile, { firstName, lastName }, signal)
      if (signal && !signal.aborted && result.user._id === user._id) {
        onProfile(result.user)
        setFirstName(result.user.firstName)
        setLastName(result.user.lastName ?? "")
        setSaved(true)
      }
    })
  }}>
    <label>First name <input className={input} required maxLength={80} value={firstName} onChange={(event) => setFirstName(event.target.value)} /></label>
    <label>Last name <input className={input} maxLength={80} value={lastName} onChange={(event) => setLastName(event.target.value)} /></label>
    <button className="yellowButton" disabled={pending}>Save profile</button>
    {saved && <p role="status">Profile saved.</p>}
    {error && <p role="alert">{error}</p>}
  </form>
}

function PasswordForm() {
  const { pending, error, run } = useAction()
  const scope = useRef(null)
  useEffect(() => {
    const cancel = new AbortController()
    scope.current = cancel
    return () => cancel.abort()
  }, [])
  return <form className="grid max-w-lg gap-4 border-t border-richblack-700 pt-6" onSubmit={(event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    run(async () => {
      const signal = scope.current?.signal
      await request("/auth/changepassword", (value) => value?.success === true, {
        oldPassword: data.get("oldPassword"), newPassword: data.get("newPassword"),
      }, signal)
      if (signal && !signal.aborted) window.location.assign("/login")
    })
  }}>
    <h2 className="text-xl font-semibold">Change password</h2>
    <label>Current password <input className={input} name="oldPassword" type="password" autoComplete="current-password" required maxLength={72} /></label>
    <label>New password <input className={input} name="newPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={72} /></label>
    <button className="yellowButton" disabled={pending}>Change password</button>
    {error && <p role="alert">{error}</p>}
  </form>
}

const accountLabels = {
  profile: "Profile", learning: "My learning", cart: "Cart", orders: "Orders", support: "Support",
  assigned: "Assigned cases", studio: "Course drafts", categories: "Categories",
}
export default function ConventionalAccount({ user, area, id }) {
  const dispatch = useDispatch()
  const student = user.accountType === "Student"
  const operator = user.accountType === "Admin"
  const navigation = [
    "profile", ...(student ? ["learning", "cart", "orders"] : []),
    ...(user.accountType === "Instructor" ? ["studio"] : []), "support", ...(operator ? ["assigned", "categories"] : []),
  ]
  let contents
  if (!navigation.includes(area) || (id && !(area === "studio" ? objectId(id) : ref(id)))) contents = <p role="alert">Page unavailable.</p>
  else if (area === "profile") contents = <>
    <Profile user={user} onProfile={(account) => dispatch(setUser(account))} />
    <PasswordForm />
  </>
  else if (area === "learning") contents = <Learning />
  else if (area === "cart") contents = <Cart />
  else if (area === "orders") contents = id ? <Order id={id} /> : <Orders />
  else if (area === "studio") contents = <CourseStudio courseId={id} />
  else if (area === "categories") contents = <Categories />
  else contents = id ? <CaseDetail id={id} operator={area === "assigned"} /> : <CaseList operator={area === "assigned"} />
  return <main className="mx-auto grid w-full max-w-3xl gap-6 px-6 py-10">
    <nav aria-label="Account" className="flex flex-wrap gap-4">
      {navigation.map((item) => <Link className="text-yellow-25" aria-current={item === area ? "page" : undefined}
        key={item} to={"/account/" + item}>{accountLabels[item]}</Link>)}
    </nav>
    <h1 className="text-3xl font-semibold">{accountLabels[area] ?? "Account"}</h1>
    {contents}
  </main>
}
