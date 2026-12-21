# StudyNotion: fixes and audit

## 1. Root causes

**Explore Full Catalog opened My Profile.** The button in `pages/Home.jsx` linked to `/signup`. `OpenRoute` sends every logged-in user from `/signup` to `/dashboard/my-profile`. No full catalog page existed either. Added `/catalog` and pointed the button to it.

**Reviews not shown**
- The course page and the instructor dashboard had no review list at all.
- "Reviews from other learners" existed only as a slider on Home, About and Contact. It had a fixed height, always showed 4 columns, looped even with too few reviews, and had no loading or empty state.
- Cancel in the review form submitted it (no `type="button"`).
- The form closed even when saving failed, and hid the server's reason.
- The server accepted any rating, including 0 and 9.

**Footer 404s.** It linked to about 45 paths that had no routes.

**Also fixed**
- Public course list and course details returned instructors' full user records, including password hashes and tokens. Review responses included student emails.
- Category page: spun forever for an unknown name, showed 404 for an empty category, crashed the API with only one category, and omitted instructor names.
- Admins saw a cart icon leading to a 404.
- Refreshing a dashboard page showed 404 briefly while the user loaded.

**Security note:** because password hashes were publicly readable, ask instructors to change their passwords once this is deployed. Their old `resetPasswordToken` values were exposed too; clear them in the database.

## 2. Modified files
- server/controllers/Category.js, Course.js, RatingandReview.js
- server/models/RatingandReview.js
- src/App.jsx
- src/components/Common/Footer.jsx, Navbar.jsx, ReviewSlider.jsx
- src/components/core/Catalog/Course_Card.jsx, Course_Slider.jsx
- src/components/core/Dashboard/Instructor.jsx
- src/components/core/ViewCourse/CourseReviewModal.jsx
- src/data/footer-links.js
- src/pages/Catalog.jsx, CourseDetails.jsx, Error.jsx, Home.jsx, ViewCourse.jsx
- src/services/operations/courseDetailsAPI.js

## 3. New files
- src/pages/AllCourses.jsx, Support.jsx, Faqs.jsx, PrivacyPolicy.jsx, Terms.jsx
- src/components/Common/InfoPage.jsx
- src/components/core/Course/CourseReviews.jsx, ReviewCard.jsx
- src/components/core/Dashboard/InstructorDashboard/InstructorReviews.jsx

The full updated code is in these files.

## 4. Database changes
`RatingAndReview` now has timestamps and a unique index on `{ user, course }`. No migration is needed (old reviews take their date from their ID). Mongoose builds the index at startup; it will not build if duplicates already exist. Check in `mongosh`:

    db.ratingandreviews.aggregate([{ $group: { _id: { u: "$user", c: "$course" }, n: { $sum: 1 } } }, { $match: { n: { $gt: 1 } } }])
    db.ratingandreviews.find({ $or: [{ rating: { $lt: 1 } }, { rating: { $gt: 5 } }] })

The second query finds old out-of-range ratings.

## 5. APIs and routes
APIs (no new endpoints, paths under /api/v1/course):
- `GET getReviews`: optional `?courseId=`; no emails.
- `POST createRating`: validates course ID, rating 1-5 and text.
- `GET getAverageRating`: also accepts `?courseId=`.
- `GET getAllCourses`: adds category, description, ratings; safe instructor fields.
- `POST getCourseDetails`, `getFullCourseDetails`, `editCourse`: safe instructor fields.
- `POST getCategoryPageDetails`: empty category returns 200; adds instructor names.

New pages: `/catalog`, `/support`, `/faqs`, `/privacy-policy`, `/terms`.

Footer: social icons removed (no real links). Privacy and Terms are starter text; have them reviewed before launch.

## 6. Test results
Real Express routes, middleware, controllers and Mongoose validation, with database queries replaced by an in-memory stand-in (MongoDB could not be downloaded in the test environment). Browser tests ran in Chrome against a production build: 35 passed, 1 failed.

| Area | Result |
|---|---|
| Explore Full Catalog: reproduced on original, fixed | Pass |
| Catalog shows published courses only | Pass |
| Submit review, list updates, duplicate and missing rating rejected | Pass |
| Review on course page, home slider, instructor dashboard | Pass |
| 10 footer links, click and refresh: Student, Instructor, Admin, logged out | Pass |
| Invalid URL shows 404 | Pass |
| 375px width: catalog, course page, FAQs | Pass |
| 375px width: About | Fail: existing contact form overflows by 14px |

Not tested: a real MongoDB (including the unique index), Razorpay, Cloudinary, email, course creation and publishing, enrolment.

## 7. Problems found and NOT fixed (outside this task)
Serious, fix before going live:
1. `sendotp` returns the OTP in its response, so email verification can be bypassed.
2. Signup accepts `accountType: "Admin"` from anyone.
3. `DELETE /course/deleteCourse` has no authentication.
4. `editCourse` does not check ownership and lets any instructor set any field on any course.
5. `getFullCourseDetails` does not check enrolment, so any logged-in user can get video URLs.
6. `verifyPayment` trusts the course list from the browser: paying for a cheap course can enrol in an expensive one.

Smaller:
- The contact form emails only the sender, so you never receive the message, and it shows no success message.
- The mobile menu button does nothing; the dashboard is not mobile friendly.
- "Add to Cart" on the mobile course page has no handler.
- Other Home buttons ("Learn More", "Book a Demo") still go to signup or login, so logged-in users land on My Profile.
- The course page advertises a 30-day money-back guarantee, but there is no refund feature.
- Draft courses can be opened by ID.
- Root `package-lock.json` is out of sync, so `npm ci` fails.

## 8. Run it
    npm install
    cd server && npm install && cd ..
    npm run dev

Keep your existing `.env` files; no variable names changed. On hosts other than Netlify, send all paths to `index.html` so refresh works.
