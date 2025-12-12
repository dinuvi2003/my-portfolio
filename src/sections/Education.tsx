import EducationCard from "../components/EducationCard";
import EducationTitle from "../components/EducationTitle";

const EducationSection = () => {
  return (
    <section id="education" className="w-full py-20 px-6 lg:px-40">
      <EducationTitle title="Education" />

      <div className="max-w-4xl mx-auto">
        
        <EducationCard
          year="2023 - Present"
          institution="Sri Lanka Institute Of Information Technology"
          qualification="BSc (Hons) Information Technology"
          details="Specialized in Software Engineering"
        />

        <EducationCard
          year="2014 - 2023"
          institution="Rathnavali Balika Vidyalaya, Gampaha"
          qualification="G.C.E. O/L , A/L"
          details="Completed school with 1 B pass & 2 C passes for G.C.E. A/L in Physical Science stream"
        />

        
      </div>
    </section>
  );
};

export default EducationSection;
