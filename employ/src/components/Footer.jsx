export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">
      {/* Main Footer Content */}
      <div className="py-12 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Left: Brand & Mission */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Kinfield</h3>
          <p className="text-white text-sm">
            Empowering organizations with flexible employee management solutions
            designed to support growth and innovation.
          </p>
        </div>

        {/* Middle: Navigation Links */}
        <div className="flex flex-col space-y-2">
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <a href="#about" className="hover:text-gray-200">About Us</a>
          <a href="#expertise" className="hover:text-gray-200">Expertise</a>
          <a href="#services" className="hover:text-gray-200">Services</a>
          <a href="#testimonials" className="hover:text-gray-200">Testimonials</a>
          <a href="#cta" className="hover:text-gray-200">Contact</a>
        </div>

        {/* Right: Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-200"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="hover:text-gray-200"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-6 text-center text-white text-sm">
        <a href="#terms" className="hover:text-gray-200 mx-2">Terms</a> | 
        <a href="#privacy" className="hover:text-gray-200 mx-2">Privacy</a>
        <p className="mt-4">© 2026 Kinfield Inc. All rights reserved.</p>
      </div>

      {/* Large Brand Text Block */}
      <div className="bg-blue-950 py-16 text-center">
        <h2 className="text-6xl md:text-7xl font-extrabold tracking-wide text-white opacity-80">
          Kinfield
        </h2>
      </div>
    </footer>
  );
}
