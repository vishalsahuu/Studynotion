import RatingStars from "../../Common/RatingStars"

// Reviews saved before timestamps were added still carry a date in their ID
const reviewDate = (review) =>
  new Date(review.createdAt || parseInt(review._id.slice(0, 8), 16) * 1000)

export default function ReviewCard({ review }) {
  const { user } = review
  // user is null when the account has since been deleted
  const name = user ? `${user.firstName} ${user.lastName}` : "Former student"

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-richblack-700 bg-richblack-800 p-4">
      <div className="flex items-center gap-3">
        <img
          src={
            user?.image ||
            `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
              name
            )}`
          }
          alt={name}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-richblack-5">{name}</p>
          <p className="text-xs text-richblack-300">
            {reviewDate(review).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold text-yellow-50">
          {review.rating.toFixed(1)}
        </span>
        <RatingStars Review_Count={review.rating} Star_Size={18} />
      </div>
      <p className="whitespace-pre-line break-words text-sm text-richblack-50">
        {review.review}
      </p>
    </article>
  )
}
