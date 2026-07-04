function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-cyan-400">
          Karthick K
        </h1>

        <ul className="flex gap-8 text-lg">
          <li><a href="#home" className="hover:text-cyan-400">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
          <li> <a href="#experience" className="hover:text-cyan-400">Experience</a></li>
          <li> <a href="#education" className="hover:text-cyan-400">Education</a></li>
          <li> <a href="#certifications" className="hover:text-cyan-400"> Certifications </a></li>
          <li> <a href="#contact" className="hover:text-cyan-400">Contact </a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;