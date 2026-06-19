export default function Showcase() {
  return (
    <section id="kinfield" className="relative bg-blue-950 text-white py-32 px-6">
      {/* Background Image (optional subtle overlay) */}
      <div className="absolute inset-0">
        <img
          src="/images/kinfield-theme.png"   // replace with your image path
          alt="Kinfield Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 text-center">
        <h2 className="text-6xl md:text-7xl font-extrabold tracking-wide">
          Kinfield
        </h2>
      </div>
    </section>
  );
}
