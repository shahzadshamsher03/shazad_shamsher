
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Codeify – AI Powered Code Review Tool",
    description: "Built an AI-powered code review tool that analyzes code and provides ratings, bug detection, and improvement suggestions.",
    image: "/projects/project5.png",
    tags: ["React.js", "Vite"," Tailwind CSS", "Monaco Editor"," Google Gemini API"],
    demoUrl: "#",
    githubUrl: "https://github.com/shahzadshamsher03/Codeify-AI-Powered-Code-Review-Tool.git",
  },
   {
    id: 2,
    title: "ShopSphere – Full Stack E-Commerce Platform",
    description: " Developed a full-stack e-commerce platform for product browsing, cart and address management, and online order placement.",
    image: "/projects/project4.png",
    tags: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Razorpay"],
    demoUrl: "#",
    githubUrl: "https://github.com/shahzadshamsher03/ShopSphere-Full-Stack-E-Commerce-Platform.git",
  },
  {
    id: 3,
    title: "MindMate– Mental Wellness Web Application",
    description: " Developed a mental wellness web app with AI chatbot support, mood tracking, and wellness tools.",
    image: "/projects/project6.png",
    tags: ["React.js", "Tailwind CSS", "JavaScript", "MongoDb"],
    demoUrl: "#",
    githubUrl: "https://github.com/shahzadshamsher03/Mindmate.git",
  },
  {
    id: 4,
    title: "Public Complaint Tracker",
    description:
      "Built a full-stack grievance management platform that enables citizens to report, track, and monitor complaints with real-time updates, location-based reporting, and secure evidence uploads.",
    image: "/projects/pctracker.jpeg",
    tags: ["React.js","Node.js","Express.js", "MongoDB ","Socket.IO","Tailwind CSS","Cloudinary"],
    demoUrl: "https://public-complain-tracker.vercel.app/",
    githubUrl: "https://github.com/shahzadshamsher03/public-complain-tracker.git",
  },
  

];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span key={key} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/shahzadshamsher03"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
