function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-800 text-white py-20"
    >
      <div className="max-w-5xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Contact Me
        </h2>

        <div className="bg-slate-900 rounded-2xl p-10 shadow-lg space-y-6">

          {/* Email */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400">
              📧 Email
            </h3>

            <a
              href="mailto:kkarthick22112001@gmail.com"
              className="text-gray-300 hover:text-cyan-400"
            >
              kkarthick22112001@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400">
              📱 Phone
            </h3>

            <a
              href="tel:+918428913607"
              className="text-gray-300 hover:text-cyan-400"
            >
              +91 84289 13607
            </a>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400">
              📍 Location
            </h3>

            <p className="text-gray-300">
              Madurai, Tamil Nadu, India
            </p>
          </div>

          {/* LinkedIn */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400">
              💼 LinkedIn
            </h3>

            <a
              href="https://www.linkedin.com/in/karthick-k-934a80282"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              www.linkedin.com/in/karthick-k-934a80282
            </a>
          </div>

          {/* GitHub */}
          <div>
            <h3 className="text-xl font-semibold text-cyan-400">
              💻 GitHub
            </h3>

            <a
              href="https://github.com/dkkarthick2211"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              github.com/dkkarthick2211
            </a>
          </div>

          {/* Resume Button */}
          <div className="pt-6">
            <a
              href="/resume.pdf"
              download
              className="inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
            >
              📄 Download Resume
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;