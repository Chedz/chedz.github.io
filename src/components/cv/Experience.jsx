const experience = [
  {
    role: 'Dive Instructor',
    company: 'Blue Marlin',
    location: 'Gili Trawangan, Indonesia',
    period: '2026 — 2027',
    summary: 'Recreational and technical diving instruction across a broad range of experience levels.',
    points: [
      'Train divers from complete beginners through to dive professionals.',
      'Qualified as a mixed-gas technical diver to 55 metres.',
      'Advise local reef-mapping conservation projects from a technical standpoint.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Imagine Learning',
    location: 'Dublin, Ireland (Hybrid)',
    period: '2021 — 2025',
    summary: 'Built and maintained scalable web systems for distributed educational platforms.',
    points: [
      'Designed front-end and back-end systems for distributed environments.',
      'Automated CI/CD pipelines with GitOps, Argo and Spinnaker.',
      'Reduced regression risk with Jest unit tests and Cypress end-to-end testing.',
      'Built and deployed containers with Docker and Kubernetes.',
      'Developed REST APIs and AWS integrations across EC2, S3, CloudFront and Lambda.',
      'Collaborated across teams and documented solutions for technical and non-technical audiences.',
    ],
  },
];

function Experience() {
  return (
    <section className="cv-section" aria-labelledby="experience-heading">
      <div className="cv-section-heading">
        <span>02</span>
        <h2 id="experience-heading">Experience</h2>
      </div>
      <div className="cv-timeline">
        {experience.map((job) => (
          <article className="cv-job" key={`${job.company}-${job.period}`}>
            <div className="cv-job-meta">
              <p className="cv-period">{job.period}</p>
              <p>{job.location}</p>
            </div>
            <div className="cv-job-content">
              <h3>{job.role}</h3>
              <p className="cv-company">{job.company}</p>
              <p className="cv-summary">{job.summary}</p>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
