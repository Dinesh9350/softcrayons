import Image from "next/image";
import Link from "next/link";

const FooterLink = ({ href, children }) => (
  <li className="flex items-start gap-1.5 group">
    <Image
      src="/images/footer/chevron.svg"
      alt="chevron"
      width={14}
      height={14}
      
    />
    <Link
      href={href}
      className="text-gray-400 hover:text-orange-400 transition-colors duration-200 text-xs leading-tight"
    >
      {children}
    </Link>
  </li>
);

export default FooterLink;
