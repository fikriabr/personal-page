/**
 * @typedef {Object} Experience
 * @property {string} year - The duration or specific year of the role.
 * @property {string} company - The name of the employer or organization.
 * @property {string} jobTitle - The official title held during the period.
 * @property {string} description - A summary of responsibilities, achievements, and tech used.
 */

/**
 * A collection of professional work experiences and educational milestones.
 * This data is typically mapped to render ExperienceCard components.
 * * @type {Experience[]}
 */
export const experienceData = [
  {
    year: "2021 - now",
    company: "PT Photon Interactive Indonesia",
    jobTitle: "Senior Software Engineer (Frontend)",
    description: "Leveraging expertise in Next.js (SSR) and ReactJS, I developed high-performance, responsive web applications that significantly enhanced user experience and engagement. My work involved building complex API integrations (REST/GraphQL) with caching for efficient data retrieval, while also ensuring high code quality and reliability through rigorous unit testing using Jest and RTL. I collaborated with international teams to architect dynamic solutions, including a headless commerce platform integrated with Shopify and Contentful, all while ensuring full compliance with essential ADA accessibility standards.",
  },
  {
    year: "January 2021 - July 2021",
    company: "PT Asuransi Astra Buana",
    jobTitle: "Software QA Automation",
    description: "Designed and maintained a scalable Katalon Studio (Groovy/Java) framework, covering end-to-end UI and API regression suites. I managed the full testing lifecycle, from meticulous test case creation to executing both manual and automation testing to ensure zero-defect deployments. To guarantee system resilience, I conducted load testing to analyze performance under peak traffic.",
  },
  {
    year: "May 2018 - December 2020",
    company: "PT Darya-Varia Laboratoria",
    jobTitle: "Full Stack Developer (.NET)",
    description: "I built end-to-end (Full Stack) applications utilizing C# and ASP.NET, establishing strong experience in Object-Oriented Programming (OOP) principles and scalable service architecture. I also focused on the reliability and efficiency of production environments by managing and optimizing SQL Server databases, which included the creation of RDL Reports. Furthermore, I maintained and enhanced existing systems to ensure continuous operation and performance.",
  },
  {
    year: "Mar 2018 - May 2018",
    company: "PT Xsis Mitra Utama",
    jobTitle: "Bootcamp .NET Developer",
    description: "Mastered core .NET Framework concepts and SQL Server database management while applying advanced C# programming logic to build robust, scalable problem-solving solutions.",
  },
]
