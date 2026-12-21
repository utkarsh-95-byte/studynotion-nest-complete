import { sessionA } from '../services/apis'
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Outlet, useParams } from "react-router-dom"

import CourseReviewModal from "../components/core/ViewCourse/CourseReviewModal"
import VideoDetailsSidebar from "../components/core/ViewCourse/VideoDetailsSidebar"
import { getFullDetailsOfCourse } from "../services/operations/courseDetailsAPI"
import {
  setCompletedLectures,
  setCourseSectionData,
  setEntireCourseData,
  setTotalNoOfLectures,
} from "../slices/viewCourseSlice"

export default function ViewCourse() {
  const { courseId } = useParams()
  const { token } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.profile)
  const [loaded, setLoaded] = useState(null)
  const [denied, setDenied] = useState(false)
  const [reviewModal, setReviewModal] = useState(false)

  useEffect(() => {
    let current = true
    setLoaded(null)
    setDenied(false)
    dispatch(setEntireCourseData(null))
    dispatch(setCourseSectionData([]))
    dispatch(setCompletedLectures([]))
    dispatch(setTotalNoOfLectures(0))
    getFullDetailsOfCourse(courseId, token).then((courseData) => {
      if (!current) return
      if (!courseData) {
        setDenied(true)
        return
      }
      const sections = courseData.courseDetails.courseContent
      dispatch(setCourseSectionData(sections))
      dispatch(setEntireCourseData(courseData.courseDetails))
      dispatch(setCompletedLectures(courseData.completedVideos))
      dispatch(setTotalNoOfLectures(sections.reduce((count, section) => count + section.subSection.length, 0)))
      setLoaded({ courseId, token, actor: user?._id })
    })
    return () => {
      current = false
      dispatch(setEntireCourseData(null))
      dispatch(setCourseSectionData([]))
      dispatch(setCompletedLectures([]))
      dispatch(setTotalNoOfLectures(0))
    }
  }, [courseId, token, user?._id, dispatch])

  if (denied) return <p role="alert" className="mx-6 mt-8 text-white">This course is unavailable to your session.</p>
  if (loaded?.courseId !== courseId || loaded.token !== token || loaded.actor !== user?._id) {
    return <p role="status" className="mx-6 mt-8 text-white">Loading course</p>
  }

  return (
    <>
      <div className="relative flex min-h-[calc(100vh-3.5rem)]">
        <VideoDetailsSidebar setReviewModal={setReviewModal} id={courseId} readOnly={sessionA} />
        <div className="h-[calc(100vh-3.5rem)] flex-1 overflow-auto">
          <div className="mx-6">
            <Outlet />
            {/* <VideoDetails></VideoDetails> */}
          </div>
        </div>
      </div> 
      {reviewModal && <CourseReviewModal setReviewModal={setReviewModal} />}
    </>
  )
}
