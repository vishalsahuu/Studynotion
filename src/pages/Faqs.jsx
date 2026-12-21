import InfoPage from "../components/Common/InfoPage"

const faqs = [
  [
    "Who can buy a course?",
    "Create a Student account, open a course and choose Buy Now or Add to Cart.",
  ],
  [
    "Where are my courses?",
    "After payment they appear under Dashboard, then Enrolled Courses.",
  ],
  [
    "How do I review a course?",
    "Open an enrolled course and choose Add Review. You can review each course once, with a rating from 1 to 5.",
  ],
  [
    "Who can see my review?",
    "Reviews are public. They show your name, profile picture, rating, text and date, not your email address.",
  ],
  [
    "How do I publish a course?",
    "Sign up as an Instructor, choose Add Course, build your sections and lectures, then publish it.",
  ],
  [
    "Can I delete my account?",
    "Yes, under Dashboard, then Settings.",
  ],
]

export default function Faqs() {
  return (
    <InfoPage title="Frequently Asked Questions">
      {faqs.map(([question, answer]) => (
        <details
          key={question}
          className="rounded-lg border border-richblack-700 bg-richblack-800 p-4"
        >
          <summary className="cursor-pointer font-semibold text-richblack-5">
            {question}
          </summary>
          <p className="mt-3 leading-7">{answer}</p>
        </details>
      ))}
    </InfoPage>
  )
}
