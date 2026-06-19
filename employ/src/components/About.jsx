export default function About() {
  return (
    <section id="about" className="bg-blue-950 text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Kinfield</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            With years of expertise in employee management, Kinfield delivers tailored
            solutions that empower organizations to grow. By understanding your unique
            challenges, our team provides strategic insights to ensure success through
            collaboration and innovation.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Our mission is to simplify workforce management — from onboarding and performance
            tracking to secure data handling — so you can focus on scaling your business with confidence.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/about-kinfield.png"
            alt="Kinfield Team"
            className="rounded-lg shadow-lg w-80 md:w-[400px] lg:w-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
