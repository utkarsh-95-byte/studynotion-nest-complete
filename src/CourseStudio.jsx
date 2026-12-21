import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { request, useAction, useRemote } from "./services/conventionalAPI"

const button = "blackButton disabled:opacity-50"
const input = "w-full rounded bg-richblack-800 p-3 text-richblack-5"
const block = "grid gap-3 rounded border border-richblack-700 p-4"
const id = (value) => typeof value === "string" && /^[a-f0-9]{24}$/.test(value)
const version = (value) => Number.isSafeInteger(value) && value >= 0
const list = (value, valid) => Array.isArray(value) && value.every(valid)
const category = (item) => id(item?._id) && typeof item.name === "string"
const categories = (value) => list(value, category)
const course = (item) => id(item?._id) && typeof item.courseName === "string" &&
  typeof item.courseDescription === "string" && ["Draft", "Published"].includes(item.status) &&
  (item.priceMinor === null || version(item.priceMinor)) && version(item.version)
const courses = (value) => list(value, course)
const lesson = (item) => id(item?._id) && typeof item.title === "string" && typeof item.description === "string"
const section = (item) => id(item?._id) && typeof item.sectionName === "string" && list(item.lessons, lesson)
const detail = (item) => course(item) && list(item.sections, section)
const mutation = (value) => value?.success === true && version(value.version)
const categoriesPath = "/authoring/categories"
const coursesPath = "/authoring/courses"

function Status({ remote, error }) {
  return <>
    {!remote.result && <p role="status">Loading?</p>}
    {remote.result?.error && <div role="alert">
      <p>{remote.result.error}</p><button type="button" className={button} onClick={remote.refresh}>Retry</button>
    </div>}
    {error && <p role="alert">{error}</p>}
  </>
}

function MetadataForm({ record, choices, disabled, onSave }) {
  const [name, setName] = useState(record?.courseName ?? "")
  const [description, setDescription] = useState(record?.courseDescription ?? "")
  const [categoryId, setCategory] = useState(record?.category ?? "")
  const [amount, setAmount] = useState(record?.priceMinor == null ? "" : String(record.priceMinor / 100))
  return <form className={block} onSubmit={(event) => {
    event.preventDefault()
    onSave({ name, description, category: categoryId, priceMinor: Math.round(Number(amount) * 100) })
  }}>
    <label>Course name <input className={input} value={name} maxLength={120} required onChange={(event) => setName(event.target.value)} /></label>
    <label>Description <textarea className={input} value={description} maxLength={4000} required onChange={(event) => setDescription(event.target.value)} /></label>
    <label htmlFor="draft-category">Category</label>
    <select id="draft-category" className={input} value={categoryId} required onChange={(event) => setCategory(event.target.value)}>
      <option value="">Select a category</option>
      {choices.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
    </select>
    <label>Catalogue price (INR) <input className={input} type="number" min="0" step="0.01" value={amount} required onChange={(event) => setAmount(event.target.value)} /></label>
    <button className={button} disabled={disabled}>{record ? "Save draft details" : "Create draft"}</button>
  </form>
}

function NameForm({ label, name, buttonText, pending, onSave }) {
  return <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
    event.preventDefault()
    onSave(new FormData(event.currentTarget).get("name"))
  }}>
    <label>{label} <input name="name" className={input} defaultValue={name} required maxLength={160} /></label>
    <button className={button} disabled={pending}>{buttonText}</button>
  </form>
}

function LessonForm({ item, pending, onSave }) {
  return <form className={block} onSubmit={(event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSave({ title: data.get("title"), description: data.get("description") })
  }}>
    <label>Lesson title <input className={input} name="title" defaultValue={item?.title} required maxLength={160} /></label>
    <label>Lesson description <textarea className={input} name="description" defaultValue={item?.description} required maxLength={4000} /></label>
    <button className={button} disabled={pending}>{item ? "Save lesson" : "Add lesson"}</button>
  </form>
}

function DraftCurriculum({ record, pending, onSave }) {
  return <section className="grid gap-4">
    <h2 className="text-xl font-semibold">Curriculum</h2>
    {record.sections.map((item) => {
      const path = "/sections/" + item._id
      return <section key={item._id} className={block}>
        <NameForm label="Section name" name={item.sectionName} buttonText="Rename section" pending={pending}
          onSave={(name) => onSave(path, { name })} />
        {item.lessons.map((entry) => <div className="grid gap-2" key={entry._id}>
          <LessonForm item={entry} pending={pending} onSave={(values) => onSave(path + "/lessons/" + entry._id, values)} />
          {entry.removable === true && <button type="button" className={button} disabled={pending}
            onClick={() => {
              if (window.confirm("Remove this empty-media draft lesson?")) onSave(path + "/lessons/" + entry._id + "/remove", {})
            }}>Remove draft lesson</button>}
        </div>)}
        <LessonForm pending={pending} onSave={(values) => onSave(path + "/lessons", values)} />
        {item.removable === true && <button type="button" className={button} disabled={pending} onClick={() => {
          if (window.confirm("Remove this empty draft section?")) onSave(path + "/remove", {})
        }}>Remove empty section</button>}
      </section>
    })}
    <NameForm label="New section name" buttonText="Add section" pending={pending} onSave={(name) => onSave("/sections", { name })} />
  </section>
}

function StudioList() {
  const own = useRemote(coursesPath, courses)
  const choices = useRemote(categoriesPath, categories)
  const { pending, error, run } = useAction()
  const navigate = useNavigate()
  return <div className="grid gap-4">
    <Status remote={own} error={error} />
    <Status remote={choices} />
    {own.result?.data && <ul className="grid gap-3">{own.result.data.map((item) => <li className={block} key={item._id}>
      <Link className="text-yellow-25" to={"/account/studio/" + item._id}>{item.courseName}</Link>
      <p>{item.status}</p>
    </li>)}</ul>}
    {choices.result?.data?.length === 0 && <p>Ask an administrator to create a category before starting a draft.</p>}
    {choices.result?.data?.length > 0 && <MetadataForm choices={choices.result.data} disabled={pending} onSave={(values) => run(async () => {
      const created = await request(coursesPath, course, values)
      navigate("/account/studio/" + created._id)
    })} />}
  </div>
}

function StudioDetail({ courseId }) {
  const path = coursesPath + "/" + courseId
  const record = useRemote(path, detail)
  const choices = useRemote(categoriesPath, categories)
  const { pending, error, run } = useAction()
  const data = record.result?.data
  const editable = data?.status === "Draft"
  function save(suffix, values) {
    run(async () => {
      await request(path + suffix, mutation, { ...values, version: data.version })
      record.refresh()
    })
  }
  return <div className="grid gap-4">
    <Link className="text-yellow-25" to="/account/studio">All my courses</Link>
    <Status remote={record} error={error} />
    {data && <h2 className="text-xl font-semibold">{data.courseName} · {data.status}</h2>}
    {editable && <>
      <Status remote={choices} />
      {choices.result?.data && <MetadataForm key={data.version} record={data} choices={choices.result.data} disabled={pending}
        onSave={(values) => save("", values)} />}
      <DraftCurriculum key={data.version} record={data} pending={pending} onSave={save} />
      <p>Draft editing is available here. Publication requires approved protected media.</p>
    </>}
    {data?.status === "Published" && <Link className="text-yellow-25" to={"/courses/" + data._id}>Open published course</Link>}
  </div>
}

export function CourseStudio({ courseId }) {
  return courseId ? <StudioDetail courseId={courseId} /> : <StudioList />
}

export function Categories() {
  const remote = useRemote(categoriesPath, categories)
  const { pending, error, run } = useAction()
  return <div className="grid gap-4">
    <Status remote={remote} error={error} />
    {remote.result?.data && <ul className="grid gap-3">{remote.result.data.map((item) => <li className={block} key={item._id}>
      <h2 className="font-semibold">{item.name}</h2>
      {typeof item.description === "string" && <p>{item.description}</p>}
    </li>)}</ul>}
    <form className={block} onSubmit={(event) => {
      event.preventDefault()
      const form = event.currentTarget
      const values = new FormData(form)
      run(async () => {
        await request(categoriesPath, category, { name: values.get("name"), description: values.get("description") })
        form.reset()
        remote.refresh()
      })
    }}>
      <label>Category name <input className={input} name="name" required maxLength={120} /></label>
      <label>Description <textarea className={input} name="description" required maxLength={1000} /></label>
      <button className={button} disabled={pending}>Create category</button>
    </form>
  </div>
}
