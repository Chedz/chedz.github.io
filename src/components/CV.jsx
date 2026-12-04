import './CV.css';
import CVHero from './cv/CVHero.jsx';
import Expertise from './cv/Expertise.jsx';
import Experience from './cv/Experience.jsx';
import Credentials from './cv/Credentials.jsx';
import Awards from './cv/Awards.jsx';
import CVFooter from './cv/CVFooter.jsx';

function CV() {
  return (
    <main className="cv">
      <CVHero />
      <Expertise />
      <Experience />
      <div className="cv-section cv-two-column">
        <Credentials />
        <Awards />
      </div>
      <CVFooter />
    </main>
  );
}

export default CV;
