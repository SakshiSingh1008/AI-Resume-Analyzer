export default function ResumePreview({ resume }) {
  if (!resume) return null;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 p-10">
      <div className="text-center border-b pb-6">
        <h1 className="text-4xl font-bold text-gray-900">{resume.name}</h1>

        <p className="text-lg text-indigo-600 mt-2">{resume.title}</p>

        <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-600">
          <span>📞 {resume.phone}</span>

          <span>📧 {resume.email}</span>

          <span>🔗 {resume.linkedin}</span>

          <span>💻 {resume.github}</span>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2">
          Professional Summary
        </h2>

        <p className="mt-3 text-gray-700 leading-7">{resume.summary}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2">Technical Skills</h2>

        <div className="flex flex-wrap gap-3 mt-4">
          {resume.skills?.map((skill, index) => (
            <span
              key={index}
              className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2">Experience</h2>

        {resume.experience?.map((exp, index) => (
          <div key={index} className="mt-5">
            <h3 className="font-bold text-lg">{exp.role}</h3>

            <p className="text-indigo-600">{exp.company}</p>

            <p className="text-sm text-gray-500">{exp.duration}</p>

            <ul className="list-disc pl-6 mt-3 space-y-2">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2">Projects</h2>

        {resume.projects?.map((project, index) => (
          <div key={index} className="mt-5">
            <h3 className="font-bold">{project.title}</h3>

            <ul className="list-disc pl-6 mt-2 space-y-2">
              {project.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold border-b pb-2">Education</h2>

        {resume.education?.map((edu, index) => (
          <div key={index} className="mt-4">
            <h3 className="font-semibold">{edu.degree}</h3>

            <p>{edu.institute}</p>

            <p className="text-gray-500 text-sm">{edu.duration}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
