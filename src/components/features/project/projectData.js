/**
 * @typedef {Object} Project
 * @property {string} projectName - The title or name of the project.
 * @property {string} description - A comprehensive summary of the project's features, goals, and functionality.
 * @property {string} techStack - A comma-separated string listing the technologies, frameworks, and libraries used.
 * @property {string} [featured] - (Optional) If true, the project will appear in the "Featured Projects" section.
 * @property {string} [screenshot] - The file path or URL for the project's preview image.
 */

/**
 * A collection of professional projects, internal tools, and applications developed.
 * These are typically displayed in a portfolio or project showcase section.
 * * @type {Project[]}
 */

export const projectData = [
  {
    projectName: "Bally E commerce - Bally",
    description: "A headless e-commerce web platform powered by Shopify and Contentful, built to deliver a premium online shopping experience for Bally’s luxury leather products—including shoes, bags, and accessories. The solution decouples the storefront from the commerce backend to enable high performance, flexible UI/UX customization, and scalable content delivery across global markets.",
    techStack: "ReactJs, NextJs, React-Redux, TailwindCSS, Rest API, GraphQL, Shopify, Contentful, React Testing Library",
    featured: true,
    screenshot: "/assets/bally-2025.webp"
  },
  {
    projectName: "AI Interviewer - Photon",
    description: "A web application designed to help interviewers easily search for and upload job descriptions to be displayed, as well as to streamline and simplify the interview process.",
    techStack: "ReactJs, React-Redux, Material UI, Rest API, Node Js, Express Js, MongoDB",
    featured: false,
    screenshot: "/assets/ai-interviewer.webp"
  },
  {
    projectName: "JMACS App - Intellitech",
    description: "A web-based system designed to manage comprehensive inmate information, including classification, visitation scheduling, behavioral records, and other administrative processes. The application streamlines data entry, tracking, and reporting to support correctional facility operations.",
    techStack: "ReactJs, React-Redux, Material UI, Rest API, RTL",
    featured: true,
    screenshot: "/assets/jmacs.webp"
  },
  {
    projectName: "eMolecule - Frontier Scientific Inc",
    description: "A web application that enables researchers and laboratories to search, request, and purchase chemical compounds and liquid materials. The platform provides tools to manage compound composition, specifications, and ordering details, helping streamline procurement workflows for chemical inventory and research operations.",
    techStack: "ReactJs, NextJs, React-Redux, Material UI, Rest API, Enzyme",
    featured: true,
    screenshot: "/assets/emolecule.webp"
  }
]