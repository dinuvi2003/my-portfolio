interface EducationCardProps {
  year: string;
  institution: string;
  qualification: string;
  details?: string;
}

const EducationCard = ({ year, institution, qualification, details }: EducationCardProps) => {
  return (
    <div className="border border-blue-900/40 rounded-xl p-8 mb-10 bg-black/20 hover:border-blue-400 transition">
      <p className="text-blue-400 font-medium mb-2">{year}</p>
      
      <h3 className="text-xl font-semibold mb-2 text-white">
        {institution}
      </h3>

      <p className="text-gray-300 mb-3">{qualification}</p>

      {details && <p className="text-gray-400 text-sm">{details}</p>}
    </div>
  );
};

export default EducationCard;

