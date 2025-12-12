import ProjectCard from "../components/ProjectCard";
import type { ProjectCardProps } from "../components/ProjectCard";
import TravelLanka from "../assets/TravelLanka.png"

const ProjectsSection = () => {
  const projects: ProjectCardProps[] = [
    {
      image: TravelLanka,
      title: "Travel Lanka - Tourism Management System",
      description:
        "A smart platform that helps travelers explore Sri Lanka with real-time travel info, destination guides, hotel listings, and itinerary planning tools.",
      status: "Completed",
      tech: ["React", "JavaScript", "Node.js", "MongoDB"],
      link: "https://github.com/dinuvi2003/Travel_Lanka.git",
    },
    {
      image: "/images/unilife.png",
      title: "EcoSync - Digital Waste Management Platform",
      description:
        "A centralized system that connects households, collectors, and recycling centers to streamline waste collection, tracking, and eco-friendly disposal.",
      status: "Completed",
      tech: ["JavaScript", "Tailwind CSS", "Next.js", "Node.js"],
      link: "https://github.com/buddhika-development/EcoSync.git",
    },
    {
      image: "/images/quickfix.png",
      title: "EcoLoop - Sustainable E-commerce Platform",
      description:
        "An online marketplace promoting eco-friendly shopping, allowing users to buy, sell, and discover sustainable products while supporting green living.",
      status: "Completed",
      tech: ["React Native", "TypeScript"],
      link: "https://github.com/buddhika-development/EcoLoop.git",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <h2 className="text-center text-4xl font-bold text-blue-500 mb-14">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
