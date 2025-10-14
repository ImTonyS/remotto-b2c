export default function WhyChooseUs() {
  const benefits = [
    {
      icon: "⏱️",
      title: "Time-to-hire: 12–15 days",
      description:
        "Stop losing thousands in delays. Get pre-vetted, interview-ready candidates delivered in record time.",
    },
    {
      icon: "$",
      title: "Average cost per hire: from $5,000",
      description:
        "Transparent, competitive pricing that saves you money compared to traditional recruiting agencies.",
    },
    {
      icon: "🌎",
      title: "Talent reach: All of LATAM at your fingertips",
      description:
        "Access the largest pool of vetted tech talent across Latin America, ready to join your team.",
    },
  ];

  return (
    <section className="bg-neutral-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <p className="text-sm font-semibold text-blue-400 uppercase tracking-wide mb-4">
            WHY CHOOSE US?
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Every week without the right people costs you thousands in delays.
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">With us:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-neutral-800 rounded-2xl p-8 border border-neutral-700 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl mb-6 text-white text-xl font-bold">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {benefit.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
