import { Link } from "react-router-dom"

import InfoPage, { InfoSection } from "../components/Common/InfoPage"

export default function PrivacyPolicy() {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="What StudyNotion collects and how it is used."
    >
      <InfoSection heading="Information we collect">
        <p>
          Your name, email address, account type and password (stored hashed),
          plus any profile details or picture you add. We also keep your
          enrolments, lecture progress and reviews.
        </p>
      </InfoSection>
      <InfoSection heading="How we use it">
        <p>
          To run your account, give you access to courses, confirm purchases and
          send account emails.
        </p>
      </InfoSection>
      <InfoSection heading="Services we rely on">
        <p>
          Razorpay processes payments, Cloudinary hosts uploaded images and
          videos, and an email provider delivers our messages.
        </p>
      </InfoSection>
      <InfoSection heading="What others can see">
        <p>
          Reviews and instructor profiles (name, picture and bio) are public.
        </p>
      </InfoSection>
      <InfoSection heading="Browser storage">
        <p>
          We use a sign-in cookie and your browser's local storage to keep you
          logged in and to remember your cart.
        </p>
      </InfoSection>
      <InfoSection heading="Your choices">
        <p>
          You can edit your profile or delete your account in Settings. Reviews
          you posted may remain, shown without your name. For other requests,{" "}
          <Link to="/contact" className="text-yellow-50">
            contact us
          </Link>
          .
        </p>
      </InfoSection>
    </InfoPage>
  )
}
