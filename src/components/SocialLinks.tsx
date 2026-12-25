import { Facebook, Instagram, Youtube } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

const XIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const SocialLinks = ({ className = '', iconSize = 20 }: SocialLinksProps) => {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <a
        href={siteConfig.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="text-current hover:text-[#D49A6A] transition-colors"
        aria-label="Instagram"
      >
        <Instagram size={iconSize} />
      </a>
      <a
        href={siteConfig.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="text-current hover:text-[#D49A6A] transition-colors"
        aria-label="Facebook"
      >
        <Facebook size={iconSize} />
      </a>
      <a
        href={siteConfig.social.x}
        target="_blank"
        rel="noopener noreferrer"
        className="text-current hover:text-[#D49A6A] transition-colors"
        aria-label="X"
      >
        <XIcon size={iconSize} />
      </a>
      <a
        href={siteConfig.social.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="text-current hover:text-[#D49A6A] transition-colors"
        aria-label="YouTube"
      >
        <Youtube size={iconSize} />
      </a>
    </div>
  );
};

export default SocialLinks;
