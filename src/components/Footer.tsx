import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark pt-12 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-extrabold text-white">
              MY<span className="text-accent">GYM</span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Your neighborhood gym with world-class facilities. Helping members
              achieve their fitness goals since day one.
            </p>
            <div className="flex gap-4 mt-6">
              {["Facebook", "Instagram", "X", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-bold">
                    {social[0]}
                    {social === "YouTube" ? "T" : ""}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Careers", "Press", "Blog"].map((link) => (
                <li key={link}>
                  {link === "Blog" ? (
                    <Link href="/blog" className="text-gray-400 text-sm hover:text-white transition-colors">
                      {link}
                    </Link>
                  ) : (
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Membership</h4>
            <ul className="space-y-3">
              {["Plans & Pricing", "Join Now", "Corporate", "Student Discount"].map(
                (link) => (
                  <li key={link}>
                    {link === "Join Now" ? (
                      <Link href="/join" className="text-gray-400 text-sm hover:text-white transition-colors">
                        {link}
                      </Link>
                    ) : (
                      <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                        {link}
                      </a>
                    )}
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>1-800-MY-GYM</li>
              <li>hello@mygym.com</li>
              <li>Mon - Fri: 5AM - 11PM</li>
              <li>Sat - Sun: 7AM - 9PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} MyGym. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map(
              (link) => (
                <a key={link} href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
