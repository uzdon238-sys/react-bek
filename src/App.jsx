import react from 'react'

const App = () => {
  return  (
    <div className="bg-[#020b1c] text-white min-h-screen font-sans overflow-x-hidden">
      <header className="w-full px-10 py-6 flex items-center justify-between border-b border-white/10">
        <div className="text-xl font-bold tracking-wide">
          AI<span className="text-cyan-400">Cyber</span>
        </div>

        <nav className="hidden md:flex gap-10 text-sm text-gray-300">
          <a href="#" className="hover:text-white">
            Home
          </a>
          <a href="#" className="hover:text-white">
            About
          </a>
          <a href="#" className="hover:text-white">
            Services
          </a>
          <a href="#" className="hover:text-white">
            Blog
          </a>
          <a href="#" className="hover:text-white">
            Contact
          </a>
        </nav>

        <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded text-sm">
          Sign Up
        </button>
      </header>

      {/* HERO */}
      <section className="relative px-10 lg:px-24 py-24 flex flex-col lg:flex-row items-center justify-between">
        <div className="max-w-xl z-10">
          <p className="uppercase tracking-[4px] text-cyan-400 text-xs mb-4">
            NEXT GENERATION PLATFORM
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Artificial intelligence <br /> & Cyber security
          </h1>

          <p className="text-gray-400 mb-8 leading-relaxed">
            Lorem ipsum is placeholder text commonly used in the graphic,
            print, and publishing industries for previewing layouts and visual
            mockups.
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md">
              Get Started
            </button>

            <button className="bg-[#1a2335] hover:bg-[#222c41] px-6 py-3 rounded-md flex items-center gap-2">
              ▶ Watch Video
            </button>
          </div>
        </div>

        {/* Rocket Illustration */}
        <div className="relative mt-16 lg:mt-0">
          <div className="absolute inset-0 blur-3xl bg-cyan-500/20 rounded-full"></div>

          <div className="relative w-[360px] h-[360px] flex items-center justify-center">
            <div className="absolute w-[300px] h-[300px] rounded-full border border-cyan-500/20"></div>
            <div className="absolute w-[240px] h-[240px] rounded-full border border-cyan-500/20"></div>

            <div className="text-[120px] animate-bounce">.</div>
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <section className="px-10 lg:px-24 py-10 border-y border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center text-gray-400">
          <div className="text-2xl font-semibold">Logoipsum</div>
          <div className="text-2xl font-semibold">Logoipsum</div>
          <div className="text-2xl font-semibold">Logoipsum</div>
          <div className="text-2xl font-semibold">Logoipsum</div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="px-10 lg:px-24 py-24 flex flex-col lg:flex-row items-center gap-20">
        {/* Illustration */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>

            <div className="relative w-[350px] h-[350px] rounded-3xl border border-cyan-500/20 flex items-center justify-center">
              <div className="text-[120px]">🧠</div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold leading-tight mb-6">
            Apply AI, Deep Learning and Data Science to solve
          </h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            Lorem ipsum is placeholder text commonly used in the graphic,
            print, and publishing industries for previewing layouts and visual
            mockups.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-10 lg:px-24 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
          {[
            "Naxly as the Winners in Global Agency Awards",
            "Expert Prespective Agency Awards",
            "Business Prespective Global Agency Awards",
            "Value for Results in Global Agency Awards",
            "Global Experience in Agency Awards",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#0b1222] border border-white/5 rounded-xl p-6 text-center hover:border-cyan-500/40 transition"
            >
              <div className="text-5xl mb-5">🤖</div>

              <h3 className="font-semibold mb-4 leading-snug">{item}</h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                Lorem ipsum is placeholder text commonly used in the graphic,
                print, and publishing industries.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="px-10 lg:px-24 py-28 flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1">
          <h2 className="text-4xl font-bold leading-tight mb-6">
            What our clients says about our awesome solutions
          </h2>

          <div className="space-y-5 text-gray-400 leading-relaxed">
            <p>
              To take a trivial example, which of us ever undertakes laborious
              physical exercise.
            </p>

            <p>
              Except to obtain some advantage from it who do not know.
            </p>

            <p>
              Lorem ipsum is placeholder text commonly used in the graphic,
              print, and publishing.
            </p>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

            <div className="relative w-[420px] h-[320px] rounded-3xl border border-white/10 bg-[#0b1222] flex items-center justify-center">
              <div className="text-[120px]">💻</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-10 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Left */}
          <div>
            <div className="text-3xl font-bold text-cyan-400 mb-4">
              45 x 58.24
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum is placeholder text commonly used in the graphic,
              print, and publishing industries.
            </p>
          </div>

          {/* Columns */}
          {["Information", "Footer Menu", "Useful Links", "About the Store"].map(
            (title, index) => (
              <div key={index}>
                <h4 className="font-semibold mb-5">{title}</h4>

                <ul className="space-y-3 text-gray-400 text-sm">
                  <li>Home</li>
                  <li>About</li>
                  <li>Services</li>
                  <li>Blog</li>
                </ul>
              </div>
            )
          )}
        </div>
      </footer>
    </div>
  );
}

export default App
