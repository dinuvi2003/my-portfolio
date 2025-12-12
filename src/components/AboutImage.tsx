import profile from "../assets/about.jpg";

export default function AboutImage() {
  return (
    <div className="w-[350px] h-[450px] rounded-xl overflow-hidden shadow-lg">
      <img
        src={profile}
        alt="Profile Photo"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
