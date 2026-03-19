import { ExternalLink, Github } from "lucide-react";
import FreshFitsImageLogo from "../assets/freshFitsLogo.png";
import FreshFitsImage from "../assets/freshfits.png";

const featuredProject = {
  title: "FreshFits",
  description:
    "A full-stack e-commerce platform designed to support secure user authentication, product browsing, cart management, and order processing. Built with a React frontend and Spring Boot backend, with MySQL for persistent storage and cloud deployment for scalability.",
  tools: ["React", "TailwindCSS", "Spring Boot", "MySQL", "AWS"],
  highlights: [
    "JWT authentication with refresh token flow",
    "Cart reservation logic with expiration handling",
    "REST API integration between frontend and backend",
    "Cloud deployment and production-ready architecture",
  ],
  url: "https://freshfitssa.netlify.app/",
  github: "https://github.com/Banele78/freshfits",
  image: FreshFitsImage,
  imageLogo: FreshFitsImageLogo,
};

const projects = [
  {
    title: "AesthesticsHub",
    description:
      "A social platform that allows users to create posts, interact through comments and likes, and engage with content from other users in a community-driven environment.",
    tools: ["React.js", "CSS", "Spring Boot"],
    url: "https://aesthesticshub.netlify.app",
    github: "https://github.com/Banele78/aestheticsHub-2.2",
  },
  {
    title: "ConvoSync",
    description:
      "A real-time chat application focused on seamless and secure communication, with responsive design and cloud-based messaging support.",
    tools: ["React", "JavaScript", "CSS", "Firebase"],
    url: "https://convosync.netlify.app/",
    github: "https://github.com/Banele78/chatApp",
  },
  {
    title: "NumWise Calculator",
    description:
      "A responsive calculator application that performs core arithmetic operations through a simple and user-friendly interface.",
    tools: ["React", "JavaScript", "CSS", "HTML"],
    url: "https://numwise.netlify.app/",
    github: "https://github.com/Banele78/Calculator",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative  sm:py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-primary mb-2">
            My Work
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Projects
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm sm:text-base">
            I build full-stack applications with strong backend foundations
            using Java, Spring Boot, REST APIs, MySQL, and React.
          </p>
        </div>

        {/* Featured Project */}
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 mb-10 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
          <div className="grid lg:grid-cols-2 items-start gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 p-2 overflow-hidden">
                  <img
                    src={featuredProject.imageLogo}
                    alt="FreshFits logo"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                    Featured Project
                  </p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                    {featuredProject.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {featuredProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Architecture:
                </span>{" "}
                React → REST API → Spring Boot → MySQL
              </p>

              <div className="flex items-center gap-3 flex-wrap pt-2">
                <a
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>

                <a
                  href={featuredProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary/30 hover:text-primary"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 blur-xl opacity-60"></div>

              <div className="relative rounded-2xl border border-border bg-secondary/30 p-4">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={featuredProject.image}
                    alt="FreshFits project screenshot"
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                    Key Features
                  </p>

                  <ul className="space-y-3">
                    {featuredProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                      >
                        <span className="text-primary mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-xl border border-border bg-card p-6 flex flex-col gap-4 transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
