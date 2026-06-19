export default function HelpCenter() {
  return (
    <section
      id="help"
      className="relative bg-blue-950 text-white py-24 px-6"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/help-bg.png"   // replace with your background image
          alt="Kinfield Help Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Kinfield Help Center
        </h2>
        <p className="text-lg mb-8">
          We’re here with the guidance you need to manage your workforce and bring your ideas to life.
        </p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto flex items-center bg-white rounded-lg shadow-md overflow-hidden">
          <input
            type="text"
            placeholder="What can we help with?"
            className="flex-grow px-4 py-3 text-black focus:outline-none"
          />
          <button className="bg-blue-950 text-white px-6 py-3 font-semibold hover:bg-blue-900 transition">
            🔍 Search
          </button>
        </div>
        </div>
        </section>
        
  );
}
