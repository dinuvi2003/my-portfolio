import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false); 

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6"> 
        <h1 className="text-lg md:text-xl font-semibold text-blue-400"> 
          Dinuvi Senevirathne
        </h1>

        <ul className="hidden md:flex items-center space-x-10 text-gray-300">
          <li><a href="#hero" className="hover:text-blue-400 cursor-pointer">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400 cursor-pointer">About</a></li>
          <li><a href="#education" className="hover:text-blue-400 cursor-pointer">Education</a></li>
          <li><a href="#projects" className="hover:text-blue-400 cursor-pointer">Projects</a></li>
        </ul>

        <button 
          className="md:hidden text-blue-400 bg-white/10 p-3 rounded-xl border border-white/30" 
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>

      </div>

      {open && (
        <div className="md:hidden w-full py-6 flex flex-col items-center space-y-6 text-blue-400 bg-black/95 border-t border-gray-700">
          <a href="#hero" onClick={() => setOpen(false)} className="hover:text-white text-lg">Home</a>
          <a href="#about" onClick={() => setOpen(false)} className="hover:text-white text-lg">About</a>
          <a href="#education" onClick={() => setOpen(false)} className="hover:text-white text-lg">Education</a>
          <a href="#projects" onClick={() => setOpen(false)} className="hover:text-white text-lg">Projects</a>
        </div>
      )}

    </nav>
  );
};

export default Navbar;

