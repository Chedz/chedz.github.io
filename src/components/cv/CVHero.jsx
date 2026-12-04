function CVHero() {
  return (
    <section className="cv-hero" aria-labelledby="cv-name">
      <div className="cv-kicker">Portfolio / CV</div>
      <h1 id="cv-name">Eoin Chedzey</h1>
      <p className="cv-title">Software Engineer &amp; Dive Instructor</p>
      <p className="cv-intro">
        Software engineer with 4+ years of experience creating scalable, dependable products across web development,
        cloud infrastructure and distributed systems. Equally comfortable shaping system architecture, shipping polished
        interfaces or solving difficult problems beneath the surface.
      </p>
      {/* <div className="cv-contact">
        <a href="mailto:***@gmail.com">****@gmail.com</a>
        <span>+***. **** **</span>
        <span>Place, Co. Place, Ireland</span>
      </div> */}
    </section>
  );
}

export default CVHero;
