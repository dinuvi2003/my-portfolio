import TechBadge from "./TechBadge";
import StatusBadge from "./StatusBadge";

export interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  status: "Completed" | "Ongoing";
  tech: string[];
  link: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  image,
  title,
  description,
  status,
  tech,
  link,
}) => {
  return (
    <div className="bg-[#0A0A0A] border border-gray-800 rounded-xl p-4 hover:scale-[1.02] duration-200">
      
      <img
        src={image}
        className="w-full h-60 object-cover rounded-lg"
        alt={title}
      />

      <div className="flex items-center justify-between mt-4">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <StatusBadge status={status} />
      </div>

      <p className="text-gray-400 mt-2 text-sm">{description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {tech.map((item, i) => (
          <TechBadge key={i} label={item} />
        ))}
      </div>

      <a
        href={link}
        target="_blank"
        className="mt-5 block w-32 text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-lg"
      >
        View Project →
      </a>
    </div>
  );
};

export default ProjectCard;
