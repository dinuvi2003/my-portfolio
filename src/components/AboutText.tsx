// export default function AboutText() {
//   return (
//     <div className="max-w-xl leading-relaxed text-lg text-gray-300">
//       <p className="mb-6">
//         I’m a passionate full-stack developer building modern web and mobile applications. 
//         I specialize in <span className="text-blue-400 font-semibold">React, Node.js, Java </span> 
//         and <span className="text-blue-400 font-semibold">JavaScript</span>.
//       </p>

//       <p className="mb-6">
//         I love solving complex problems and creating efficient digital solutions 
//         that deliver exceptional user experiences.
//       </p>

//       <p>
//         I’m especially interested in 
//         <span className="text-blue-400 font-semibold"> Fintech, UI engineering,</span> 
//         and anything that involves <span className="text-blue-400 font-semibold">numbers & analytics</span>.
//       </p>
//     </div>
//   );
// }

export default function AboutText() {
  return (
    <div className="w-[90%] md:max-w-xl mx-auto leading-relaxed text-base md:text-lg text-gray-300">
      <p className="mb-6">
        I’m a passionate full-stack developer building modern web and mobile applications.
        I specialize in{" "}
        <span className="text-blue-400 font-semibold">React, Node.js, Java</span>{" "}
        and <span className="text-blue-400 font-semibold">JavaScript</span>.
      </p>

      <p className="mb-6">
        I love solving complex problems and creating efficient digital solutions
        that deliver exceptional user experiences.
      </p>

      <p>
        I’m especially interested in{" "}
        <span className="text-blue-400 font-semibold">Fintech, UI engineering</span>, 
        and anything that involves{" "}
        <span className="text-blue-400 font-semibold">numbers & analytics</span>.
      </p>
    </div>
  );
}
