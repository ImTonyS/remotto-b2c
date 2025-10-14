export default function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24 relative">
      {/* Grid background with very low opacity */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: "120px 130px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="p-8 sm:p-12 mb-12">
            <blockquote className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-12">
              "In just <span className="text-blue-600">2 weeks</span> we hired{" "}
              <span className="text-blue-600">4 backend engineers</span>.{" "}
              <span className="text-blue-600">Massive savings</span>.
              <span className="text-blue-600"> Zero headaches</span>."
            </blockquote>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="text-center flex gap-4">
                <p className="font-semibold text-neutral-900">Brenda Chavez</p>

                <p className="text-gray-600 font-medium">
                  GigWorld Talent Solution
                </p>
              </div>
            </div>
          </div>

          <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
            Trusted by fast-growing SaaS, fintech, and U.S. startups who move
            fast and can't afford delays.
          </p>
        </div>
      </div>
    </section>
  );
}
