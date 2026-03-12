const stats = [
  { number: "50+", label: "Locations Nationwide" },
  { number: "30+", label: "Ways to Move" },
  { number: "10+", label: "Years of Excellence" },
  { number: "50K+", label: "Happy Members" },
];

export default function Stats() {
  return (
    <section className="bg-dark py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-accent font-bold tracking-widest text-sm uppercase mb-12">
          Turning Motivation Into Results
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                {stat.number}
              </p>
              <p className="text-gray-400 font-medium text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
