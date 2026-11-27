/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Chethan P",
  title: "Hi, I'm Chethan",
  subTitle: emoji(
    "Data Engineer and Business Analyst who thinks about the product. I work with stakeholders to turn business needs into features, validate Snowflake data with SQL, and support Agile delivery, functional testing, and AI-enabled workflows."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1b0RsKDnggaq4j-9GbVDZ97U0FNaErHyf/view?usp=drive_link", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/ChethanPalapuram",
  linkedin: "https://www.linkedin.com/in/chethan-p1/",
  gmail: "chethanpalapuram@gmail.com",
  facebook: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "DATA ENGINEER & BUSINESS ANALYST CONNECTING BUSINESS NEEDS TO DATA PRODUCTS",
  skills: [
    emoji(
      "⚡ Build and maintain data pipelines across cloud platforms and warehouses"
    ),
    emoji(
      "⚡ Translate stakeholder needs into requirements and product features"
    ),
    emoji("⚡ Validate data and support functional testing and Agile delivery"),
    emoji("⚡ Explore AI-enabled workflows for QA and team productivity")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "SQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "Snowflake", fontAwesomeClassname: "fas fa-snowflake"},
    {skillName: "dbt", fontAwesomeClassname: "fas fa-database"},
    {
      skillName: "dbt Snapshots / SCD Type 2",
      fontAwesomeClassname: "fas fa-history"
    },
    {skillName: "Snowpipe", fontAwesomeClassname: "fas fa-stream"},
    {skillName: "ETL / SSIS", fontAwesomeClassname: "fas fa-project-diagram"},
    {skillName: "SSMS", fontAwesomeClassname: "fas fa-database"},
    {skillName: "Azure Data Factory", fontAwesomeClassname: "fas fa-cloud"},
    {skillName: "Azure Storage Accounts", fontAwesomeClassname: "fas fa-cloud"},
    {skillName: "Fivetran", fontAwesomeClassname: "fas fa-sync"},
    {skillName: "Azure DevOps", fontAwesomeClassname: "fas fa-code-branch"},
    {skillName: "Visual Studio", fontAwesomeClassname: "fas fa-code"},
    {skillName: "Tableau", fontAwesomeClassname: "fas fa-chart-bar"},
    {skillName: "Power BI", fontAwesomeClassname: "fas fa-chart-pie"},
    {skillName: "AWS", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-github"},
    {skillName: "MCP", fontAwesomeClassname: "fas fa-network-wired"},
    {skillName: "Postman", fontAwesomeClassname: "fas fa-paper-plane"},
    {skillName: "Jira", fontAwesomeClassname: "fab fa-jira"},
    {skillName: "Confluence", fontAwesomeClassname: "fas fa-book"},
    {skillName: "CoCo (Cortex Code)", fontAwesomeClassname: "fas fa-robot"},
    {skillName: "AI Skills", fontAwesomeClassname: "fas fa-brain"}
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of Dayton",
      logo: require("./assets/images/ud.png"),
      subHeader: "Master of Science in Computer Science",
      duration: "August 2023 - May 2025",
      desc: "Master of Science in Computer Science, May 2025.",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Snowflake & Data Engineering",
      progressPercentage: "90%"
    },
    {
      Stack: "Data Visualization",
      progressPercentage: "90%"
    },
    {
      Stack: "Cloud Data Platforms",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false
};

// Work Experience
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Data Engineer",
      company: "Compunnel Inc.",
      date: "April 2026 – Present",
      descBullets: [
        "Moving data pipelines from SQL Server to Snowflake as the legacy data warehouse is decommissioned.",
        "Working with SSIS, SQL Server Agent, Azure Data Factory, and dbt Cloud.",
        "Building AI-agent proofs of concept and AI skills for QA.",
        "Using MCP to connect Jira and Confluence to AI tools.",
        "Gathering requirements from stakeholders."
      ]
    },
    {
      role: "Data Engineer",
      company: "Lakshya Technologies Inc.",
      date: "August 2025 – March 2026",
      descBullets: [
        "Built ETL/ELT pipelines with SQL, Python, AWS S3, Lambda, Glue, and dbt.",
        "Participated in sprint ceremonies.",
        "Documented data lineage and supported data governance."
      ]
    },
    {
      role: "Business Data Analyst",
      company: "Zenerals Contracts and Services",
      companylogo: require("./assets/images/zenerals_logo.jpg"),
      date: "May 2022 – May 2023",
      descBullets: [
        "Gathered requirements and validated operational data.",
        "Analyzed operational data using Excel.",
        "Built automated reports that reduced manual reporting work by 40%."
      ]
    }
  ]
};

// Some big projects you have worked on

const bigProjects = {
  title: "Personal Projects",
  subtitle: "SELECTED DATA, ANALYTICS, AND SOFTWARE PROJECTS",
  projects: [
    {
      image: require("./assets/images/yahoo.png"),
      projectName: "Yahoo.com redisign",
      projectDesc:
        "Redesigned Yahoo.com with a modern, user-centered interface, focusing on streamlined navigation, improved accessibility, and visually consistent branding. Created high-fidelity mockups in Figma and implemented a responsive prototype with HTML, CSS, and JavaScript, emphasizing clean layouts, intuitive content organization, and enhanced readability. The project demonstrates expertise in UI/UX design, front-end development, and usability improvements for large-scale web platforms.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://better-yahoo.netlify.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/earthquake.png"),
      projectName: "World Earthquake Data",
      projectDesc:
        "Developed an interactive web app visualizing 20 years of global earthquake data with JavaScript, D3.js, and Leaflet, allowing users to explore seismic patterns through dynamic maps, dual time sliders, and magnitude/depth filters. The platform integrates interactive charts, brushing and linking, and animation to reveal trends in frequency and intensity, highlighting expertise in data visualization, geospatial mapping, and interactive dashboard development.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://data-visualization-earthquakes.vercel.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/wishlist.png"),
      projectName: "Universal Wishlist",
      projectDesc:
        "Designed and developed a user-friendly web application for creating, customizing, and managing personalized wish lists. The front end was built with Jinja, HTML, and CSS, while Python and Flask handled full-stack functionality with secure data management. Integrated web scraping using BeautifulSoup and Requests to extract and parse product information from external websites, enabling automated data retrieval and dynamic population of wish list entries."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Stanford ML Certification",
      subtitle: "Completed a Machine Learning certification by Andrew Ng",
      image: require("./assets/images/MLcert.png"),
      footerLink: [
        {
          name: "Certification",
          url: "https://www.coursera.org/account/accomplishments/specialization/3J8FDXMWPMYR"
        }
      ]
    },
    {
      title: "Top GPA Award",
      subtitle:
        "Won an award for achieving the top GPA in my graduating class at the University of Cincinnati",
      image: require("./assets/images/GPAaward.jpg"),
      footerLink: []
    },

    {
      title: "Mantei/MAE Award",
      subtitle:
        "Received the Mantei Outstanding Academic Excellence award by Dr.Thomas Mantei",
      image: require("./assets/images/MAE.jpeg"),
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Chethan Palapuram — Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

// Contact Section
const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Interested in data engineering, analytics, or product work? Let's talk!",
  number: "(937) 694-3621",
  email_address: "chethanpalapuram@gmail.com"
};

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  bigProjects,
  achievementSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
