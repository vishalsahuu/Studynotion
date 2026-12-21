import React, { useEffect, useState } from "react"
import { Autoplay, FreeMode, Pagination } from "swiper"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"

import { fetchReviews } from "../../services/operations/courseDetailsAPI"
import ReviewCard from "../core/Course/ReviewCard"

const MAX_PER_VIEW = 4
const TRUNCATE_WORDS = 15

const shorten = (text) => {
  const words = text.split(" ")
  return words.length > TRUNCATE_WORDS
    ? `${words.slice(0, TRUNCATE_WORDS).join(" ")} ...`
    : text
}

// Latest learner reviews across all courses (Home, About, Contact)
function ReviewSlider() {
  // undefined: loading, null: failed
  const [reviews, setReviews] = useState(undefined)

  useEffect(() => {
    ;(async () => setReviews(await fetchReviews()))()
  }, [])

  if (reviews === undefined) {
    return (
      <div className="my-10 grid place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }
  if (!reviews?.length) {
    return (
      <p className="my-10 text-richblack-200">
        {reviews === null ? "Reviews could not be loaded." : "No reviews yet."}
      </p>
    )
  }

  // Swiper only loops cleanly with at least twice the visible slides
  const loop = reviews.length >= MAX_PER_VIEW * 2

  return (
    <div className="w-full text-white">
      <div className="my-[50px]">
        <Swiper
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: MAX_PER_VIEW },
          }}
          spaceBetween={25}
          loop={loop}
          rewind={!loop}
          freeMode={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          modules={[FreeMode, Pagination, Autoplay]}
          className="w-full"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review._id}>
              <ReviewCard
                review={{ ...review, review: shorten(review.review) }}
              />
              <p className="mt-2 text-xs font-medium text-richblack-300">
                {review.course?.courseName}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default ReviewSlider
