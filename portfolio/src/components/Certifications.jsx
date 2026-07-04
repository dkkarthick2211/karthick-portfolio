function Certifications() {
  const certifications = [
    {
      title: "Generative AI Engineering: Foundations, RAG & Deployment",
      organization: "HCL GUVI",
      date: "Issued: May 2026",
    },
    {
      title: "AWS from Zero to Cloud",
      organization: "HCL GUVI",
      date: "Issued: May 2026",
    },
    {
      title: "Google Prompting Essentials",
      organization: "Coursera",
      date: "Issued: June 2026",
    },
    {
      title: "Google AI Essentials VI Badge",
      organization: "Coursera",
      date: "Issued: June 2026",
    },
    {
      title: "AI & ML and Data Analytics Intern",
      organization: "Novitech R&D Pvt. Ltd.",
      date: "March 2026 – May 2026",
    },
    {
      title: "Data Analytics Intern",
      organization: "Infotact Solutions, Bangalore",
      date: "May 2026 – June 2026",
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Certificates & Badges
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300">
                <strong>Organization:</strong> {item.organization}
              </p>

              <p className="text-gray-400 mt-2">
                {item.date}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;