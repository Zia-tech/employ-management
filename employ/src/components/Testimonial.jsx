export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Kinfield has transformed workforce management for organizations by
          streamlining HR processes and boosting productivity.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Testimonial 1 */}
        <div className="bg-white shadow-lg rounded-lg p-8 text-left">
          <p className="text-gray-700 italic mb-6">
            "Kinfield brought clarity to complex HR challenges, breaking down
            barriers and delivering innovative solutions. Their strategies
            quickly turned into real, tangible outcomes."
          </p>
          <div className="flex items-center space-x-4">
            <img
              src="/images/testimonial1.png"
              alt="Sarah Jenkins"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-blue-950">Sarah Jenkins</h4>
              <p className="text-gray-500 text-sm">HR Manager</p>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-white shadow-lg rounded-lg p-8 text-left">
          <p className="text-gray-700 italic mb-6">
            "Their expertise transformed our workflow, streamlining operations
            and unlocking new potential. The precision of their approach
            consistently exceeded expectations."
          </p>
          <div className="flex items-center space-x-4">
            <img
              src="/images/testimonial2.png"
              alt="Michael Chen"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-blue-950">Michael Chen</h4>
              <p className="text-gray-500 text-sm">Founder, Visionary Retail</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
