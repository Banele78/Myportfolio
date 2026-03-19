import profileImage from "../assets/banele2.jpg";

const skills = [
  "Java",
  "Spring Boot",
  "MySQL",
  "React",
  "JavaScript",
  "PHP",
  "TailwindCSS",
  "CSS",
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-primary mb-2">
            About Me
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Who I Am
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2 flex justify-center">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden ring-2 ring-primary/30 ring-offset-4 ring-offset-background shadow-lg shadow-primary/10 transition-all duration-500 hover:ring-primary/40">
              <img
                src={profileImage}
                alt="Banele Nhlapo - Full Stack Developer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-5">
            <p className="text-muted-foreground leading-relaxed text-base">
              I am a full-stack developer with a Diploma in Information
              Technology from Richfield Institute. I enjoy building scalable
              applications and solving real-world problems through software. My
              experience includes developing full-stack systems using React,
              Spring Boot, and MySQL, with a focus on clean architecture, secure
              authentication, and API-driven development.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-secondary-foreground transition-colors duration-300 hover:border-primary/30 hover:text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
