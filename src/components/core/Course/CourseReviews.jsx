import { useEffect, useState } from "react"

import { fetchReviews } from "../../../services/operations/courseDetailsAPI"
import GetAvgRating from "../../../utils/avgRating"
import RatingStars from "../../Common/RatingStars"
import ReviewCard from "./ReviewCard"

// "Reviews from other learners" for one course
export default function CourseReviews({ courseId, refreshKey = 0 }) {
  // undefined: loading, null: failed
  const [reviews, setReviews] = useState(undefined)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let stale = false
    ;(async () => {
      const result = await fetchReviews(courseId)
      if (!stale) setReviews(result)
    })()
    return () => {
      stale = true
    }
  }, [courseId, refreshKey, retry])

  const average = reviews?.length ? GetAvgRating(reviews) : 0

  return (
    <section className="my-8 text-richblack-5">
      <h2 className="text-[28px] font-semibold">Reviews from other learners</h2>

      {reviews === undefined ? (
        <div className="grid place-items-center py-10">
          <div className="spinner"></div>
        </div>
      ) : reviews === null ? (
        <div className="mt-4 rounded-lg border border-richblack-700 p-6 text-center">
          <p className="text-richblack-200">Reviews could not be loaded.</p>
          <button
            className="mt-2 text-yellow-50"
            onClick={() => {
              setReviews(undefined)
              setRetry((value) => value + 1)
            }}
          >
            Try again
          </button>
        </div>
      ) : reviews.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-richblack-600 p-6 text-center text-richblack-200">
          No reviews yet for this course.
        </p>
      ) : (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-yellow-50">
              {average.toFixed(1)}
            </span>
            <RatingStars Review_Count={average} Star_Size={24} />
            <span className="text-richblack-200">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
