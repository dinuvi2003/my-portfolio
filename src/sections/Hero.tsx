import profile from "../assets/profile.jpg";
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineDownload } from "react-icons/ai";

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="w-full min-h-screen bg-black text-white pt-40 md:pt-56" 
    >    
      <div 
        className="max-w-7xl mx-auto px-6 
        grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 items-center 
        text-center md:text-left" 
      >
        
        <div className="flex justify-center md:hidden mb-8"> 
          <div className="relative w-40 h-40 sm:w-48 sm:h-48"> 
            <img
              src={profile}
              alt="profile"
              className="w-full h-full rounded-full object-cover" 
            />
          </div>
        </div>

        <div className="space-y-6 order-2 md:order-1"> 
          <h2 
            className="text-4xl sm:text-5xl md:text-5xl font-bold leading-tight" 
          >
            Hello, I'm <span className="text-white">Dinuvi</span>
          </h2>

          <h3 
            className="text-xl sm:text-2xl text-blue-400 font-normal leading-relaxed" 
          >
            Full Stack Developer
          </h3>

          <p className="text-gray-300 leading-loose text-base sm:text-lg">
            Software Engineering Undergraduate @SLIIT <br />
            Building Full Stack Solutions For Real World Problems
          </p>

          <div 
            className="flex justify-center md:justify-start items-center gap-4 mt-6" 
          >
            {[
              { icon: AiOutlineGithub, link: "https://github.com/dinuvi2003" },
              { icon: AiOutlineLinkedin, link: "https://www.linkedin.com/in/dinuvi-senevirathne-0054302b7/" },
              { icon: AiOutlineDownload, link: "/resume.pdf", download: true },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                {...(item.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                className="p-3"
              >
                <item.icon className="text-blue-400 text-2xl" /> 
              </a>
            ))}
          </div>
        </div>

        <div className="hidden md:flex justify-end pr-10 order-1 md:order-2"> 
          <div className="relative w-64 h-64 md:w-72 md:h-72">
            <img
              src={profile}
              alt="profile"
              className="w-full h-full rounded-full object-cover" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
