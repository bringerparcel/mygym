const steps = [
  {
    step: "1",
    title: "Find Your Club",
    description: "Enter your zip code and find the location nearest to you.",
  },
  {
    step: "2",
    title: "Pick a Time",
    description: "Choose a day and time that works with your schedule.",
  },
  {
    step: "3",
    title: "Show Up & Start",
    description: "Walk in, get a tour, and start your free workout.",
  },
];

export default function FreeTrial() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-dark to-dark/90 rounded-3xl p-10 md:p-16 text-center">
          <p className="text-primary font-bold text-sm tracking-widest uppercase mb-3">
            Try Before You Join
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Get a Free Day Pass
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-12">
            Experience everything MyGym has to offer — no commitment, no credit
            card required.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-dark font-extrabold text-lg flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-primary text-dark font-bold text-lg rounded-full hover:bg-primary-hover transition-colors"
          >
            Get Your Free Pass
          </a>
        </div>
      </div>
    </section>
  );
}
