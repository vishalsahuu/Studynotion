import { Link } from "react-router-dom"

import InfoPage, { InfoSection } from "../components/Common/InfoPage"

export default function Support() {
  return (
    <InfoPage
      title="Help & Support"
      intro="Quick answers for the most common problems."
    >
      <InfoSection heading="Signing in">
        <p>
          Forgot your password?{" "}
          <Link to="/forgot-password" className="text-yellow-50">
            Reset it here
          </Link>{" "}
          (while logged out). If you are logged in, you can change it under
          Dashboard, then Settings.
        </p>
      </InfoSection>
      <InfoSection heading="Finding your courses">
        <p>
          Students find purchased courses under Dashboard, then Enrolled
          Courses. You can discover new ones in the{" "}
          <Link to="/catalog" className="text-yellow-50">
            full catalog
          </Link>
          .
        </p>
      </InfoSection>
      <InfoSection heading="Payments">
        <p>
          Payments are processed by Razorpay. If money was deducted but the
          course is missing, contact us with your payment ID and do not pay
          again.
        </p>
      </InfoSection>
      <InfoSection heading="Still stuck?">
        <p>
          Read the{" "}
          <Link to="/faqs" className="text-yellow-50">
            FAQs
          </Link>{" "}
          or{" "}
          <Link to="/contact" className="text-yellow-50">
            contact us
          </Link>
          .
        </p>
      </InfoSection>
    </InfoPage>
  )
}
