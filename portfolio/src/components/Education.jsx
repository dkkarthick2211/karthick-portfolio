function Education() {
  const education = [
    {
      degree: "Bachelor of Engineering (B.E.)",
      specialization: "Electronics and Communication Engineering",
      institution: "Velammal College of Engineering and Technology",
      details: "CGPA: 7.80",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      specialization: "",
      institution: "Sivakasi Nadar Matriculation Hr. Sec. School, Madurai",
      details: "Percentage: 83%",
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      specialization: "",
      institution: "St. Britto Matriculation School, Madurai",
      details: "Percentage: 95%",
    },
  ];

  return (
    <section
      id="education"
      className="bg-slate-800 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Education
        </h2>

        <div className="grid gap-8">

          {education.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-8 shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-bold text-cyan-400">
                {item.degree}
              </h3>

              {item.specialization && (
                <p className="text-lg text-gray-300 mt-2">
                  {item.specialization}
                </p>
              )}

              <p className="text-lg mt-2">
                {item.institution}
              </p>

              <p className="text-cyan-300 mt-3 font-semibold">
                {item.details}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Education;