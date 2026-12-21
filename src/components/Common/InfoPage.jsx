import Footer from "./Footer"

// Shared layout for the simple text pages linked from the footer
export default function InfoPage({ title, intro, children }) {
  return (
    <>
      <div className="bg-richblack-800 px-4 py-12 text-center">
        <h1 className="text-3xl font-semibold text-richblack-5">{title}</h1>
        {intro && (
          <p className="mx-auto mt-3 max-w-[650px] text-richblack-200">
            {intro}
          </p>
        )}
      </div>
      <div className="mx-auto min-h-[50vh] w-11/12 max-w-[800px] space-y-8 py-12 text-richblack-100">
        {children}
      </div>
      <Footer />
    </>
  )
}

export function InfoSection({ heading, children }) {
  return (
    <section>
      <h2 className="mb-2 text-xl font-semibold text-richblack-5">{heading}</h2>
      <div className="space-y-2 leading-7">{children}</div>
    </section>
  )
}
