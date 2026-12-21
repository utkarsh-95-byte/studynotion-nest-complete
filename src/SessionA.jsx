import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom"
import LoginForm from "./components/core/Auth/LoginForm"
import VideoDetails from "./components/core/ViewCourse/VideoDetails"
import CourseDetails from "./pages/CourseDetails"
import ViewCourse from "./pages/ViewCourse"
import { apiConnector } from "./services/apiConnector"
import { logout } from "./services/operations/authAPI"
import { setToken } from "./slices/authSlice"
import { setUser } from "./slices/profileSlice"

function Catalogue() {
  const [catalogue, setCatalogue] = useState(null)
  useEffect(() => {
    let current = true
    apiConnector("GET", "/api/v1/course/getAllCourses").then(({ data }) => {
      if (current) setCatalogue(data?.success === true && Array.isArray(data.data) ? data.data : false)
    }).catch(() => {
      if (current) setCatalogue(false)
    })
    return () => { current = false }
  }, [])

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-semibold">Courses</h1>
      {catalogue === null && <p role="status">Loading courses</p>}
      {catalogue === false && <p role="alert">Courses are temporarily unavailable.</p>}
      {Array.isArray(catalogue) && (
        <ul className="grid gap-4">
          {catalogue.map((course) => (
            <li key={course._id}>
              <Link className="block rounded-lg bg-richblack-800 p-5 hover:bg-richblack-700" to={"/courses/" + course._id}>
                <h2 className="text-lg font-semibold text-yellow-25">{course.courseName}</h2>
                <p className="mt-1 text-richblack-100">{course.courseDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default function SessionA() {
  const [ready, setReady] = useState(false)
  const [sessionError, setSessionError] = useState(false)
  const user = useSelector((state) => state.profile.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    let current = true
    apiConnector("GET", "/api/v1/auth/session").then(({ data }) => {
      if (current && data?.success === true && data.user?._id) {
        dispatch(setUser(data.user))
        dispatch(setToken(true))
      }
    }).catch((error) => {
      if (current && error.response?.status !== 401) setSessionError(true)
    }).finally(() => {
      if (current) setReady(true)
    })
    return () => { current = false }
  }, [dispatch])

  if (!ready) return <p role="status" className="p-6 text-white">Checking your session</p>

  return (
    <div className="min-h-screen bg-richblack-900 text-richblack-5">
      <header className="flex items-center justify-between gap-4 border-b border-richblack-700 px-6 py-4">
        <Link className="font-semibold" to="/">StudyNotion</Link>
        {user ? (
          <div className="flex items-center gap-4">
            <span>{user.firstName}</span>
            <button type="button" className="blackButton" onClick={() => dispatch(logout(navigate))}>Sign out</button>
          </div>
        ) : <Link className="text-yellow-25" to="/login">Sign in</Link>}
      </header>
      {sessionError && <p className="px-6 py-2" role="status">Your session could not be restored. Sign in again when the service is available.</p>}
      <Routes>
        <Route path="/" element={<Catalogue />} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : (
          <main className="mx-auto w-full max-w-md px-6 py-10">
            <h1 className="text-2xl font-semibold">Sign in</h1>
            <LoginForm recovery={false} />
          </main>
        )} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route element={user ? <ViewCourse /> : <Navigate to="/login" replace />}>
          <Route path="/view-course/:courseId/section/:sectionId/sub-section/:subSectionId" element={<VideoDetails />} />
        </Route>
        <Route path="*" element={<p role="alert" className="p-6">Page unavailable.</p>} />
      </Routes>
    </div>
  )
}
