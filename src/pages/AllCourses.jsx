import { useCallback, useEffect, useState } from "react"

import Footer from "../components/Common/Footer"
import Course_Card from "../components/core/Catalog/Course_Card"
import { getAllCourses } from "../services/operations/courseDetailsAPI"

// Full catalog: every published course
export default function AllCourses() {
  // undefined: loading, null: failed
  const [courses, setCourses] = useState(undefined)

  const load = useCallback(async () => {
    setCourses(undefined)
    setCourses(await getAllCourses())
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return (
    <>
      <div className="bg-richblack-800 px-4">
        <div className="mx-auto flex min-h-[200px] max-w-maxContent flex-col justify-center gap-3">
          <p className="text-sm text-richblack-300">
            Home / <span className="text-yellow-25">All Courses</span>
          </p>
          <h1 className="text-3xl text-richblack-5">All Courses</h1>
          <p className="text-richblack-200">
            Browse every course published on StudyNotion.
          </p>
        </div>
      </div>

      <div className="mx-auto min-h-[50vh] w-11/12 max-w-maxContent py-12">
        {courses === undefined ? (
          <div className="grid place-items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : courses === null ? (
          <div className="py-20 text-center">
            <p className="text-xl text-richblack-5">
              We couldn't load the courses.
            </p>
            <button className="yellowButton mt-4" onClick={load}>
              Try again
            </button>
          </div>
        ) : courses.length === 0 ? (
          <p className="py-20 text-center text-xl text-richblack-5">
            No courses have been published yet. Please check back soon.
          </p>
        ) : (
          <>
            <p className="mb-6 text-sm text-richblack-300">
              {courses.length} {courses.length === 1 ? "course" : "courses"}
            </p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Course_Card
                  key={course._id}
                  course={course}
                  Height={"h-[220px]"}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  )
}
