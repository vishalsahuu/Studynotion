import { Link } from "react-router-dom"

function Error() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center text-3xl text-white">
      <p>Error 404 - Page Not Found</p>
      <Link to="/" className="yellowButton text-base">
        Back to Home
      </Link>
    </div>
  )
}

export default Error
