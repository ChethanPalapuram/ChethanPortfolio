import React, {useState} from "react";
import "./App.scss";

const projects = [
  {
    number: "01",
    category: "DATA ENGINEERING",
    title: "Snowflake Warehouse Migration",
    description:
      "Moving data pipelines from SQL Server to Snowflake as the legacy data warehouse is decommissioned, working across SSIS, SQL Server Agent, Azure Data Factory, and dbt Cloud.",
    tools: [
      "Snowflake",
      "SQL Server",
      "SSIS",
      "Azure Data Factory",
      "dbt Cloud"
    ],
    mark: "❄",
    tone: "peach"
  },
  {
    number: "02",
    category: "CLOUD DATA PLATFORMS",
    title: "ETL / ELT Pipelines",
    description:
      "Built data pipelines with SQL, Python, AWS services, and dbt, and documented data lineage to support governance.",
    tools: ["SQL", "Python", "AWS S3", "Lambda", "Glue", "dbt"],
    mark: "⇢",
    tone: "blue"
  },
  {
    number: "03",
    category: "AI-ENABLED QA",
    title: "AI Agent Proofs of Concept",
    description:
      "Building proofs of concept and AI skills for QA, using MCP integrations to connect Jira and Confluence with AI tools.",
    tools: ["AI agents", "MCP", "Jira", "Confluence", "QA"],
    mark: "✳",
    tone: "yellow"
  },
  {
    number: "04",
    category: "BUSINESS ANALYSIS",
    title: "Requirements to Delivery",
    description:
      "Partnering with stakeholders to clarify business needs, shape user stories, support Agile delivery, and carry out functional testing.",
    tools: ["Requirements", "Agile/Scrum", "Postman", "Jira", "Confluence"],
    mark: "◎",
    tone: "green"
  }
];

const skillGroups = [
  {
    title: "Data Engineering",
    symbol: "❄",
    skills: [
      "Snowflake",
      "dbt",
      "dbt snapshots",
      "SCD Type 2",
      "Snowpipe",
      "ETL / ELT",
      "SSIS",
      "SQL Server Management Studio (SSMS)",
      "SQL",
      "Python"
    ]
  },
  {
    title: "Cloud & Integration",
    symbol: "⇢",
    skills: [
      "Azure Data Factory (ADF)",
      "Azure Storage Accounts",
      "Fivetran",
      "Azure DevOps",
      "Pipelines",
      "AWS",
      "Azure Data Lake Storage",
      "Azure Functions",
      "Service Bus",
      "Cosmos DB"
    ]
  },
  {
    title: "Tools & Delivery",
    symbol: "◈",
    skills: [
      "Postman",
      "Jira",
      "Confluence",
      "Visual Studio",
      "Requirements",
      "User stories",
      "Agile/Scrum",
      "Functional testing",
      "Reporting"
    ]
  },
  {
    title: "Analytics & AI",
    symbol: "✳",
    skills: [
      "Power BI",
      "Tableau",
      "Rovo AI",
      "CoCo (Cortex Code)",
      "MCP",
      "AI skills",
      "AI-enabled workflows"
    ]
  }
];

const certifications = [
  {
    name: "AWS Cloud Practitioner",
    detail: "Cloud ecosystem and data architecture fundamentals"
  },
  {
    name: "Advanced SQL",
    detail: "Advanced SQL"
  },
  {
    name: "Generative AI Fundamentals",
    detail: "Generative AI fundamentals"
  },
  {
    name: "Data Engineering",
    detail: "Data Engineering"
  }
];

const experiences = [
  {
    company: "Compunnel Inc.",
    role: "Data Engineer",
    dates: "APR 2026 — PRESENT",
    mark: "C",
    summary:
      "Working with stakeholders to translate business needs into data features while supporting agile delivery, functional testing, and AI-enabled workflows.",
    highlights: [
      "Moving pipelines from SQL Server to Snowflake as the legacy data warehouse is decommissioned.",
      "Working with SSIS, SQL Server Agent, Azure Data Factory, and dbt Cloud.",
      "Building AI-agent proofs of concept and AI skills for QA.",
      "Connecting Jira and Confluence to AI tools using MCP.",
      "Gathering requirements from stakeholders."
    ]
  },
  {
    company: "Lakshya Technologies Inc.",
    role: "Data Engineer",
    dates: "AUG 2025 — MAR 2026",
    mark: "L",
    summary:
      "Built and supported cloud data pipelines and contributed to delivery practices and data governance.",
    highlights: [
      "Built ETL/ELT pipelines with SQL, Python, AWS S3, Lambda, Glue, and dbt.",
      "Participated in sprint ceremonies.",
      "Documented data lineage and supported data governance."
    ]
  },
  {
    company: "Zenerals Contracts and Services",
    role: "Business Data Analyst",
    dates: "MAY 2022 — MAY 2023",
    mark: "Z",
    summary:
      "Supported project teams by gathering requirements, validating operational data, and improving reporting workflows.",
    highlights: [
      "Gathered requirements and validated operational data.",
      "Analyzed data in Excel.",
      "Built automated reports that reduced manual reporting work by 40%."
    ]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          aria-label="Chethan Palapuram home"
        >
          CP<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={menuOpen ? "site-nav is-open" : "site-nav"}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> DATA ENGINEER & BUSINESS ANALYST
            </p>
            <h1>
              Turning data
              <br />
              into <span className="accent-text">direction.</span>
            </h1>
            <p className="hero-intro">
              Hi, I’m <strong>Chethan Palapuram</strong> — a Data Engineer and
              Business Analyst who thinks about the product. I work with
              stakeholders to turn business needs into features, validate data
              in Snowflake with SQL, and support agile delivery, functional
              testing, and AI-enabled workflows.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="mailto:chethanpalapuram@gmail.com">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-facts" aria-label="Career highlights">
              <div>
                <strong>SQL</strong>
                <small>Snowflake data checks</small>
              </div>
              <div>
                <strong>
                  40<span>%</span>
                </strong>
                <small>less manual reporting</small>
              </div>
              <div>
                <strong>MS</strong>
                <small>Computer Science · 2025</small>
              </div>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Illustration of a Snowflake data pipeline"
          >
            <div className="art-note note-top">DATA → INSIGHT</div>
            <div className="dashboard-card">
              <div className="dashboard-top">
                <span>snowflake_pipeline</span>
                <i>
                  <b />
                  <b />
                  <b />
                </i>
              </div>
              <div className="dashboard-label">DATA PIPELINE</div>
              <div className="dashboard-value">
                ETL
                <small>SQL → SNOWFLAKE</small>
              </div>
              <div className="chart-area">
                <div className="chart-y">
                  <span>SRC</span>
                  <span>RAW</span>
                  <span>STG</span>
                  <span>MART</span>
                </div>
                <div className="chart-bars" aria-hidden="true">
                  {[38, 55, 45, 70, 58, 84, 66, 94, 74, 88, 63, 100].map(
                    (height, index) => (
                      <span
                        key={index}
                        style={{"--bar-height": `${height}%`}}
                      />
                    )
                  )}
                </div>
              </div>
              <div className="chart-months">
                <span>INGEST</span>
                <span>TRANSFORM</span>
                <span>VALIDATE</span>
                <span>LOAD</span>
              </div>
              <div className="dashboard-bottom">
                <span>
                  <i className="legend-dot" /> DATA QUALITY
                </span>
                <span>DBT SNAPSHOTS</span>
              </div>
            </div>
            <div className="art-note note-bottom">
              <span>⇢</span> Built for reliable data
            </div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2>
              Good analysis starts
              <br />
              with <span className="serif-italic">good questions.</span>
            </h2>
            <div className="about-copy">
              <p>
                I’m a Data Engineer and Business Analyst who thinks about how
                data work supports the product. I partner with stakeholders to
                translate business needs into features and help teams deliver
                them with confidence.
              </p>
              <p>
                My work spans SQL-based data validation in Snowflake, cloud
                pipelines, requirements gathering, Agile delivery, functional
                testing, and AI-enabled QA workflows. I hold an M.S. in Computer
                Science from the University of Dayton.
              </p>
              <a
                className="inline-link"
                href="https://www.linkedin.com/in/chethan-p1/"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="experience section-wrap section-pad"
          id="experience"
        >
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / EXPERIENCE</div>
              <h2>
                Work that{" "}
                <span className="serif-italic">moves things forward.</span>
              </h2>
            </div>
            <span className="section-index">2022 — PRESENT</span>
          </div>
          {experiences.map(experience => (
            <article className="experience-card" key={experience.company}>
              <div className="experience-meta">
                <span className="experience-mark">{experience.mark}</span>
                <div>
                  <h3>{experience.role}</h3>
                  <p>{experience.company}</p>
                </div>
                <span className="date-pill">{experience.dates}</span>
              </div>
              <div className="experience-details">
                <p>{experience.summary}</p>
                <ul>
                  {experience.highlights.map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-wrap">
            <div className="section-heading projects-heading">
              <div>
                <div className="section-kicker">03 / SELECTED WORK</div>
                <h2>
                  Curiosity, <span className="serif-italic">put to work.</span>
                </h2>
              </div>
              <p>
                A few ways I’ve used data to answer questions, spot
                opportunities, and make complexity easier to understand.
              </p>
            </div>
            <div className="project-grid">
              {projects.map(project => (
                <article className="project-card" key={project.number}>
                  <div className={`project-visual ${project.tone}`}>
                    <span className="project-number">
                      {project.number} / CASE STUDY
                    </span>
                    <span className="project-mark" aria-hidden="true">
                      {project.mark}
                    </span>
                    <span className="visual-caption">DATA IN CONTEXT</span>
                  </div>
                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="tag-list">
                      {project.tools.map(tool => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-kicker">04 / TOOLKIT</div>
              <h2>
                Tools for{" "}
                <span className="serif-italic">the whole picture.</span>
              </h2>
            </div>
            <p>
              Practical skills for moving from a business question to a useful
              answer.
            </p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>
                  <span className="skill-symbol" aria-hidden="true">
                    {group.symbol}
                  </span>{" "}
                  {group.title}
                </h3>
                <ul>
                  {group.skills.map(skill => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-pad">
          <div className="section-wrap education-grid">
            <div>
              <div className="section-kicker">05 / EDUCATION</div>
              <h2>
                Built on{" "}
                <span className="serif-italic">strong foundations.</span>
              </h2>
            </div>
            <article className="education-card">
              <div className="education-year">
                MAY
                <br />
                2025
              </div>
              <div>
                <p className="project-category">UNIVERSITY OF DAYTON</p>
                <h3>Master of Science in Computer Science</h3>
                <p>Graduated May 2025.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="credentials section-wrap section-pad">
          <div className="section-heading">
            <div>
              <div className="section-kicker">06 / CONTINUOUS LEARNING</div>
              <h2>
                Credentials & <span className="serif-italic">curiosity.</span>
              </h2>
            </div>
          </div>
          <div className="credential-list">
            {certifications.map((certification, index) => (
              <article className="credential-row" key={certification.name}>
                <span className="credential-number">0{index + 1}</span>
                <div>
                  <h3>{certification.name}</h3>
                  <p>{certification.detail}</p>
                </div>
                <span className="credential-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">07 / LET’S CONNECT</div>
            <h2>
              Let’s make the
              <br />
              <span className="serif-italic">numbers mean something.</span>
            </h2>
            <p>
              Phone: <a href="tel:+19376943621">(937) 694-3621</a>
            </p>
            <p>
              Have a data challenge, an interesting project, or just want to
              connect? I’d love to hear from you.
            </p>
            <a
              className="button button-light"
              href="mailto:chethanpalapuram@gmail.com"
            >
              chethanpalapuram@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-socials">
              <a
                href="https://www.linkedin.com/in/chethan-p1/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/ChethanPalapuram"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">
          CP<span>.</span>
        </a>
        <span>Designed around curiosity & clear thinking.</span>
        <span>© {new Date().getFullYear()} Chethan Palapuram</span>
      </footer>
    </div>
  );
}

export default App;
