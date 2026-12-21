import { useState } from "react"
import { Link } from "react-router-dom"

import CourseReviews from "../../Course/CourseReviews"

export default function InstructorReviews({ courses }) {
  const [courseId, setCourseId] = useState(courses[0]?._id)

  return (
    <div className="mt-4 rounded-md bg-richblack-800 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex flex-wrap items-center gap-3 text-lg font-bold text-richblack-5">
          Student reviews for
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="form-style !py-2 text-sm font-medium"
          >
            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.courseName}
              </option>
            ))}
          </select>
        </label>
        <Link
          to={`/courses/${courseId}`}
          className="text-xs font-semibold text-yellow-50"
        >
          View course page
        </Link>
      </div>
      {/* key: show the spinner again when another course is picked */}
      <CourseReviews key={courseId} courseId={courseId} />
    </div>
  )
}
