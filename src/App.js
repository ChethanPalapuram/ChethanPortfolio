import React, {useState} from "react";
import "./App.scss";

const projects = [
  {
    number: "01",
    category: "VISUAL ANALYTICS",
    title: "Real-World Data Visualization",
    description:
      "Explored sales, sports, and environmental datasets to uncover trends and patterns. Created interactive dashboards and clear visual stories for better business decisions.",
    tools: ["Tableau", "Excel", "MATLAB", "PCA", "Clustering"],
    mark: "◌",
    tone: "peach"
  },
  {
    number: "02",
    category: "MARKETING ANALYTICS",
    title: "A/B Testing & Campaign Performance",
    description:
      "Compared two digital ad variations using click-through rates across Facebook, Google, Twitter, and email. Aggregated engagement metrics to inform campaign optimization.",
    tools: ["Python", "Pandas", "A/B Testing", "Pivot Tables"],
    mark: "A/B",
    tone: "blue"
  },
  {
    number: "03",
    category: "PRODUCT ANALYTICS",
    title: "Website Conversion Funnel",
    description:
      "Mapped the customer journey from visit to purchase, measured conversion and time-to-purchase, and identified the visit-to-cart stage as the largest opportunity for UX improvement.",
    tools: ["PostgreSQL", "MySQL", "Python", "SQL"],
    mark: "↘",
    tone: "yellow"
  },
  {
    number: "04",
    category: "DATA MODELING",
    title: "Business Database Design",
    description:
      "Designed normalized relational schemas for inventory and restaurant systems, then analyzed sales data to surface pricing trends and customer preferences.",
    tools: ["PostgreSQL", "MySQL", "Python", "ER Modeling"],
    mark: "▦",
    tone: "green"
  },
  {
    number: "05",
    category: "DATA ENGINEERING",
    title: "Web Scraping & Trends Analysis",
    description:
      "Built pipelines to collect public web data, transform raw HTML into structured datasets, store results in SQLite, and query the data for analysis.",
    tools: ["Python", "BeautifulSoup", "Pandas", "SQLite"],
    mark: "⌘",
    tone: "lavender"
  },
  {
    number: "06",
    category: "MACHINE LEARNING",
    title: "Deep Learning for Art Styles",
    description:
      "Trained a convolutional neural network to classify more than 2,000 images across 10 art styles, reaching approximately 88% validation accuracy.",
    tools: ["Python", "TensorFlow", "CNN", "GAN", "TensorBoard"],
    mark: "✳",
    tone: "pink"
  }
];

const skillGroups = [
  { title: "Data & BI", skills: ["SQL", "Excel", "Power BI", "Tableau", "Data visualization", "Reporting"] },
  { title: "Programming", skills: ["Python", "Pandas", "NumPy", "Git", "MATLAB"] },
  { title: "Analytics", skills: ["A/B testing", "Requirement gathering", "Data validation", "Workflow documentation", "Stakeholder communication"] },
  { title: "AI & Cloud", skills: ["Machine learning", "Deep learning", "TensorFlow", "AWS Cloud Practitioner", "Cloud analytics"] }
];

const certifications = [
  { name: "AWS Cloud Practitioner", detail: "Cloud ecosystem and data architecture fundamentals" },
  { name: "SQL Advanced · Codecademy", detail: "Joins, subqueries, window functions, indexing, and query optimization" },
  { name: "Generative AI Fundamentals", detail: "AWS AI services, responsible AI, and model deployment concepts" },
  { name: "Data Engineering", detail: "In progress · Python, SQL, PySpark, Git, PostgreSQL, and MongoDB" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Chethan Palapuram home">CP<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> DATA & BUSINESS ANALYST</p>
            <h1>Turning data<br />into <span className="accent-text">direction.</span></h1>
            <p className="hero-intro">Hi, I’m <strong>Chethan Palapuram</strong> — a data and business analyst who turns complex information into clear insights, useful dashboards, and better decisions.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="mailto:chethanpalapuram@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-facts" aria-label="Career highlights">
              <div><strong>90<span>+</span></strong><small>projects supported</small></div>
              <div><strong>40<span>%</span></strong><small>less manual reporting</small></div>
              <div><strong>MS</strong><small>Computer Science · 2025</small></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of an analytics dashboard">
            <div className="art-note note-top">INSIGHT → IMPACT</div>
            <div className="dashboard-card">
              <div className="dashboard-top"><span>performance_overview</span><i><b /><b /><b /></i></div>
              <div className="dashboard-label">PROJECT HEALTH</div>
              <div className="dashboard-value">92.8<span>%</span><small>↗ 12.4%</small></div>
              <div className="chart-area">
                <div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span></div>
                <div className="chart-bars" aria-hidden="true">
                  {[38, 55, 45, 70, 58, 84, 66, 94, 74, 88, 63, 100].map((height, index) => <span key={index} style={{"--bar-height": `${height}%`}} />)}
                </div>
              </div>
              <div className="chart-months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span></div>
              <div className="dashboard-bottom"><span><i className="legend-dot" /> VERIFIED DATA</span><span>LIVE REPORT</span></div>
            </div>
            <div className="art-note note-bottom"><span>✳</span> Curious by nature</div>
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2>Good analysis starts<br />with <span className="serif-italic">good questions.</span></h2>
            <div className="about-copy">
              <p>I’m a Data and Business Analyst with hands-on experience gathering requirements, analyzing operational data, and collaborating across 90+ projects. I enjoy making data reliable, understandable, and genuinely useful.</p>
              <p>From structuring datasets and documenting workflows to building dashboards and communicating findings, I connect business needs with practical analysis. I hold an M.S. in Computer Science from the University of Dayton.</p>
              <a className="inline-link" href="https://www.linkedin.com/in/chethan-p1/" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="experience section-wrap section-pad" id="experience">
          <div className="section-heading">
            <div><div className="section-kicker">02 / EXPERIENCE</div><h2>Work that <span className="serif-italic">moves things forward.</span></h2></div>
            <span className="section-index">2022 — 2023</span>
          </div>
          <article className="experience-card">
            <div className="experience-meta"><span className="experience-mark">Z</span><div><h3>Business Data Analyst</h3><p>Zenerals Contracts and Services</p></div><span className="date-pill">MAY 2022 — MAY 2023</span></div>
            <div className="experience-details">
              <p>Partnered with project managers, engineers, and field teams to turn project requirements and operational measurements into accurate, decision-ready information.</p>
              <ul>
                <li>Gathered and documented business requirements across <strong>90+ projects</strong>.</li>
                <li>Validated and analyzed project data, resolving inconsistencies and aligning records with scope.</li>
                <li>Built structured Excel datasets using Pivot Tables, VLOOKUP, and INDEX-MATCH.</li>
                <li>Automated reports and dashboards, reducing manual reporting effort by <strong>40%</strong>.</li>
                <li>Presented analytical insights and project updates to technical and non-technical stakeholders.</li>
              </ul>
            </div>
          </article>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-wrap">
            <div className="section-heading projects-heading">
              <div><div className="section-kicker">03 / SELECTED PROJECTS</div><h2>Curiosity, <span className="serif-italic">put to work.</span></h2></div>
              <p>A few ways I’ve used data to answer questions, spot opportunities, and make complexity easier to understand.</p>
            </div>
            <div className="project-grid">
              {projects.map(project => (
                <article className="project-card" key={project.number}>
                  <div className={`project-visual ${project.tone}`}><span className="project-number">{project.number} / CASE STUDY</span><span className="project-mark" aria-hidden="true">{project.mark}</span><span className="visual-caption">DATA IN CONTEXT</span></div>
                  <div className="project-content"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><ul className="tag-list">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <div className="section-heading">
            <div><div className="section-kicker">04 / TOOLKIT</div><h2>Tools for <span className="serif-italic">the whole picture.</span></h2></div>
            <p>Practical skills for moving from a business question to a useful answer.</p>
          </div>
          <div className="skill-grid">{skillGroups.map((group, index) => <article className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
        </section>

        <section className="education section-pad">
          <div className="section-wrap education-grid">
            <div><div className="section-kicker">05 / EDUCATION</div><h2>Built on <span className="serif-italic">strong foundations.</span></h2></div>
            <article className="education-card"><div className="education-year">MAY<br />2025</div><div><p className="project-category">UNIVERSITY OF DAYTON</p><h3>Master of Science in Computer Science</h3><p>Relevant study: Data Visualization, Advanced Python, Database Management Systems, Artificial Intelligence, and Deep Learning.</p></div></article>
          </div>
        </section>

        <section className="credentials section-wrap section-pad">
          <div className="section-heading"><div><div className="section-kicker">06 / CONTINUOUS LEARNING</div><h2>Credentials & <span className="serif-italic">curiosity.</span></h2></div></div>
          <div className="credential-list">{certifications.map((certification, index) => <article className="credential-row" key={certification.name}><span className="credential-number">0{index + 1}</span><div><h3>{certification.name}</h3><p>{certification.detail}</p></div><span className="credential-arrow" aria-hidden="true">↗</span></article>)}</div>
        </section>

        <section className="beyond section-wrap">
          <div className="section-kicker">A LITTLE BEYOND THE SPREADSHEET</div>
          <div className="beyond-grid"><h2>Strategy on the board.<br /><span className="serif-italic">Teamwork on the court.</span></h2><div className="beyond-items"><p><span>♟</span><strong>Chess champion</strong> — winner of the University of Dayton Annual Chess Competition.</p><p><span>◎</span><strong>Team captain</strong> — captained Guru Nanak Institutions Technical Campus basketball team to multiple inter-college tournament wins.</p></div></div>
        </section>

        <section className="contact section-pad" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">07 / YOUR NEXT ANALYST?</div><h2>Let’s make the<br /><span className="serif-italic">numbers mean something.</span></h2><p>Have a data challenge, an interesting project, or just want to connect? I’d love to hear from you.</p><a className="button button-light" href="mailto:chethanpalapuram@gmail.com">chethanpalapuram@gmail.com <span aria-hidden="true">↗</span></a><div className="contact-socials"><a href="https://www.linkedin.com/in/chethan-p1/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/ChethanPalapuram" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></section>
      </main>
      <footer className="site-footer section-wrap"><a className="wordmark" href="#home">CP<span>.</span></a><span>Designed around curiosity & clear thinking.</span><span>© {new Date().getFullYear()} Chethan Palapuram</span></footer>
    </div>
  );
}

export default App;
