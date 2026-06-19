export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-blue-950 to-blue-800 flex items-center justify-center px-6 py-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="text-white text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Empower Your Workforce
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Manage with Ease
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-lg mx-auto md:mx-0">
            Easily adapt to changes and streamline your employee management with
            Kinfield’s robust, flexible solutions designed to support your business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-yellow-400 text-blue-950 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300">
              Get Started
            </button>
            <button className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/kinfield-hero.png"
            alt="Kinfield Professional"
            className="rounded-lg shadow-lg w-80 md:w-[400px] lg:w-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
