const skills = [
  ['Languages', 'JavaScript, TypeScript, Node.js, React, Express.js, HTML, CSS'],
  ['Cloud & DevOps', 'AWS, Docker, Kubernetes, CI/CD, GitOps, Argo, Spinnaker'],
  ['Testing', 'Jest, Cypress, manual QA, automated QA, debugging'],
  ['Databases', 'SQL, schema design, query optimization'],
  ['Architecture', 'Distributed systems, REST APIs, system design, scalability'],
  ['Tools', 'Git, GitHub, Jira, Confluence, Slack, Figma, Miro'],
];

function Expertise() {
  return (
    <section className="cv-section" aria-labelledby="skills-heading">
      <div className="cv-section-heading">
        <span>01</span>
        <h2 id="skills-heading">Expertise</h2>
      </div>
      <div className="cv-skills">
        {skills.map(([label, value]) => (
          <article className="cv-skill" key={label}>
            <h3>{label}</h3>
            <p>{value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Expertise;
