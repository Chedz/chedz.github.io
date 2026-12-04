const awards = [
  ['Outstanding Academic Performance', 'Exceptional QCA achieved twice during my degree.'],
  ['President’s Volunteer Award', 'Recognised for my role as PRO of the university swim club.'],
  ['Sixth Year Valedictorian', 'Represented my school year in a speech to students, teachers and parents.'],
  ['Academic Student of the Year', 'Received in second year of secondary school for outstanding results.'],
  ['Leinster Cycling Team', 'Represented Leinster internationally in the 2017 Junior Tour of Ireland.'],
];

function Awards() {
  return (
    <div>
      <div className="cv-section-heading">
        <span>04</span>
        <h2>Awards</h2>
      </div>
      <div className="cv-awards">
        {awards.map(([title, description]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Awards;
