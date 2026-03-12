import Link from "next/link";

export default function Training() {
  return (
    <section id="training" className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-accent/20 to-navy/10 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-20 h-20 text-accent mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <p className="text-navy/50 font-medium">Personal Training</p>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 sm:-bottom-4 sm:-right-4 md:bottom-8 md:-right-6 bg-accent text-white font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg text-sm sm:text-base">
              Certified Trainers
            </div>
          </div>

          <div>
            <p className="text-accent font-bold text-sm tracking-widest uppercase mb-3">
              Expert Guidance
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-navy mb-4 sm:mb-6">
              Personal Training That Gets Results
            </h2>
            <p className="text-gray-mid text-lg leading-relaxed mb-8">
              Our certified personal trainers design customized workout plans
              based on your goals, fitness level, and schedule. Whether you want
              to lose weight, build muscle, or improve overall health — we have
              the expertise to get you there.
            </p>

            <div className="space-y-4">
              {[
                "Customized workout plans",
                "Nutrition guidance included",
                "Flexible scheduling",
                "Progress tracking & accountability",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-navy font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/join"
              className="inline-block mt-10 px-8 py-4 bg-accent text-white font-bold rounded-full hover:bg-accent-hover transition-colors"
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
