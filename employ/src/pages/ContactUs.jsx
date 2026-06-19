export default function ContacUs() {
  return (
    <section id="contact" className="bg-blue-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            We’re here to help 24/7
          </h2>
          <p className="text-white mb-8">
            Every Kinfield guide is trained and excited to assist you — whether
            it’s resetting your account or building a complete employee
            management solution.
          </p>

          {/* Support Options */}
          <div className="space-y-6">
            {/* Call Us */}
            <div className="bg-blue-900 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">📞 Call Us</h3>
              <p className="text-white text-sm mb-2">
                Contact our support team
              </p>
              <p className="text-lg font-bold">040-67607600</p>
              <p className="text-sm">Everyday 9:00 am – 7:00 pm</p>
              <a href="#global-directory" className="underline hover:text-gray-300">
                Global Directory
              </a>
            </div>

            {/* Chat Now */}
            <div className="bg-blue-900 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">💬 Chat Now</h3>
              <p className="text-white text-sm mb-2">
                Quick help on product issues, your account, and more.
              </p>
              <div className="flex space-x-4">
                <button className="bg-white text-blue-950 px-5 py-2 rounded font-semibold hover:bg-gray-200 transition">
                  Chat Now
                </button>
                <button className="bg-white text-blue-950 px-5 py-2 rounded font-semibold hover:bg-gray-200 transition">
                  WhatsApp
                </button>
              </div>
              <p className="text-sm mt-2">Available 24x7</p>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/help-kinfield.png"  // replace with your image
            alt="Kinfield Support"
            className="rounded-lg shadow-lg w-80 md:w-[400px] lg:w-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
