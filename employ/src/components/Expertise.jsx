export default function Expertise() {
  return (
    <section id="expertise" className="bg-blue-950 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          Expertise
        </h2>
        <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">
          Discover our commitment to excellence. With Kinfield’s advanced tools,
          we deliver tailored solutions that empower your business to grow.
        </p>

        {/* Expertise Items */}
        <div className="space-y-6">
          {/* Item 1 */}
          <div className="flex flex-col md:flex-row justify-between items-center bg-blue-900 rounded-lg p-6 hover:bg-blue-800 transition duration-300">
            <div className="flex items-center space-x-4">
              <span className="text-yellow-400 text-3xl font-bold">01</span>
              <h3 className="text-xl font-semibold">Employee Directory</h3>
            </div>
            <button className="mt-4 md:mt-0 bg-yellow-400 text-blue-950 px-5 py-2 rounded font-semibold hover:bg-yellow-300 transition duration-300">
              Learn More
            </button>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col md:flex-row justify-between items-center bg-white text-blue-950 rounded-lg p-6 hover:bg-gray-100 transition duration-300">
            <div className="flex items-center space-x-4">
              <span className="text-blue-900 text-3xl font-bold">02</span>
              <h3 className="text-xl font-semibold">Performance Tracking</h3>
            </div>
            <button className="mt-4 md:mt-0 bg-blue-900 text-white px-5 py-2 rounded font-semibold hover:bg-blue-800 transition duration-300">
              Learn More
            </button>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col md:flex-row justify-between items-center bg-blue-900 rounded-lg p-6 hover:bg-blue-800 transition duration-300">
            <div className="flex items-center space-x-4">
              <span className="text-yellow-400 text-3xl font-bold">03</span>
              <h3 className="text-xl font-semibold">Technology Solutions</h3>
            </div>
            <button className="mt-4 md:mt-0 bg-yellow-400 text-blue-950 px-5 py-2 rounded font-semibold hover:bg-yellow-300 transition duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
