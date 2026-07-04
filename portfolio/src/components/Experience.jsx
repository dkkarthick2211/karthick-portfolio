function Experience() {
  const experiences = [
    {
      company: "Infotact Solutions",
      role: "Data Analytics Intern",
      duration: "2025",
      description:
        "Worked on SQL, Python, Power BI, and dashboard development to analyze business data and generate actionable insights.",
    },
    {
      company: "Novitech R&D",
      role: "AI, ML & Data Analytics Intern",
      duration: "2025",
      description:
        "Developed machine learning models, performed data preprocessing, and created visualizations using Python and Power BI.",
    },
    {
      company: "VSV Clearing & Forwarding Agency",
      role: "Operations Manager",
      duration: "Previous Experience",
      description:
        "Managed daily operations, coordinated logistics, and improved workflow efficiency through data-driven decision making.",
    },
  ];

  return (
    <section
      id="experience"
      className="bg-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="bg-slate-800 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-2xl font-semibold text-cyan-400">
                {exp.role}
              </h3>

              <p className="text-lg font-medium">
                {exp.company}
              </p>

              <p className="text-gray-400 mb-4">
                {exp.duration}
              </p>

              <p className="text-gray-300">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;