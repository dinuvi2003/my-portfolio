interface SectionTitleProps {
  title: string;
}

const SectionTitle = ({ title }: SectionTitleProps) => {
  return (
    <h2 className="text-4xl font-bold text-center text-blue-400 mb-12">
      {title}
    </h2>
  );
};

export default SectionTitle;
