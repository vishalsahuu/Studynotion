import { Link } from "react-router-dom"

import InfoPage, { InfoSection } from "../components/Common/InfoPage"

export default function Terms() {
  return (
    <InfoPage
      title="Terms & Conditions"
      intro="The rules for using StudyNotion."
    >
      <InfoSection heading="Your account">
        <p>
          Give accurate details, keep your password private and do not share
          your account.
        </p>
      </InfoSection>
      <InfoSection heading="Courses">
        <p>
          A purchase gives you personal access to the course. Do not copy,
          resell or redistribute its content.
        </p>
      </InfoSection>
      <InfoSection heading="Instructors">
        <p>
          Publish only material you have the right to share, and keep course
          descriptions accurate.
        </p>
      </InfoSection>
      <InfoSection heading="Reviews">
        <p>
          Reviews must be honest and respectful. Abusive or misleading content
          may be removed.
        </p>
      </InfoSection>
      <InfoSection heading="Payments and refunds">
        <p>
          Prices are in Indian Rupees and payments are processed by Razorpay.
          For refund requests,{" "}
          <Link to="/contact" className="text-yellow-50">
            contact us
          </Link>{" "}
          with your payment ID.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
