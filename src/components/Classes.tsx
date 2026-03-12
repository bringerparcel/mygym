const classes = [
  {
    name: "Yoga",
    description: "Find balance, flexibility, and inner peace",
    color: "from-blue-600 to-blue-800",
  },
  {
    name: "HIIT",
    description: "High-intensity intervals for maximum burn",
    color: "from-sky-500 to-indigo-700",
  },
  {
    name: "Cycling",
    description: "Indoor cycling classes for all levels",
    color: "from-indigo-500 to-purple-700",
  },
  {
    name: "Pilates",
    description: "Core strength and full-body conditioning",
    color: "from-slate-500 to-slate-700",
  },
  {
    name: "Kickboxing",
    description: "Cardio meets martial arts for total fitness",
    color: "from-blue-500 to-cyan-700",
  },
  {
    name: "Zumba",
    description: "Dance your way to fitness with Latin beats",
    color: "from-teal-500 to-blue-700",
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-14 sm:py-20 md:py-28 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-bold text-sm tracking-widest uppercase mb-3">
            Move Your Way
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy">
            30+ Classes Included
          </h2>
          <p className="mt-4 text-gray-mid max-w-2xl mx-auto text-lg">
            From high-energy cardio to mindful movement — all classes are
            included with your membership.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {classes.map((cls) => (
            <div
              key={cls.name}
              className={`relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br ${cls.color} p-4 sm:p-8 text-white group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="absolute top-0 right-0 w-20 sm:w-32 h-20 sm:h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">{cls.name}</h3>
              <p className="text-white/80 text-xs sm:text-base">{cls.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
