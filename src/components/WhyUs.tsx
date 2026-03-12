const comparisons = [
  {
    type: "Budget Gyms",
    cons: "Bare basics, overcrowded floors, limited hours, no classes or amenities.",
  },
  {
    type: "Boutique Studios",
    cons: "One activity at premium prices. $30+ per class with no variety.",
  },
  {
    type: "MyGym",
    pros: "Full gym, 30+ classes, pool & spa, courts, personal training — all in one membership.",
    highlight: true,
  },
];

export default function WhyUs() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-bold text-sm tracking-widest uppercase mb-3">
            The Smart Choice
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy">
            Why MyGym?
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 sm:gap-8 max-w-5xl mx-auto">
          {comparisons.map((item) => (
            <div
              key={item.type}
              className={`rounded-2xl p-8 ${
                item.highlight
                  ? "bg-navy text-white border-2 border-accent shadow-xl"
                  : "bg-white border border-gray-200"
              }`}
            >
              <h3
                className={`text-xl font-bold mb-4 ${
                  item.highlight ? "text-accent" : "text-navy"
                }`}
              >
                {item.type}
              </h3>
              {item.cons && (
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <p className="text-gray-mid">{item.cons}</p>
                </div>
              )}
              {item.pros && (
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <p className="text-gray-300">{item.pros}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
