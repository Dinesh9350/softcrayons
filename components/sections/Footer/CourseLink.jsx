import Image from "next/image";

const CourseLink = ({ label }) => (
  <li className="flex items-start gap-1.5 group">
    <Image
      src="/images/footer/chevron.svg"
      alt="chevron"
      width={14}
      height={14}
    />
    <span className="text-gray-400 hover:text-orange-400 cursor-pointer transition-colors duration-200 text-xs leading-tight">
      {label}
    </span>
  </li>
);

export default CourseLink;
