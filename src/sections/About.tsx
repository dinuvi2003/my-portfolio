import AboutImage from "../components/AboutImage";
import AboutText from "../components/AboutText";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#020617] text-white flex flex-col items-center py-20"
    >
      <h2 className="text-4xl font-bold text-blue-400 mb-12">About Me</h2>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center">
        <AboutImage />
        <AboutText />
      </div>
    </section>
  );
}
