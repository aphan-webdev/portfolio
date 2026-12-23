import Link from "next/link";
import { SOCIAL_LINKS } from "../../constants";
import Logo from "./Logo";

export default function Nav() {
  return (
    <nav className="flex justify-between items-center mb-5 px-1">
      <Link href="/" aria-label="AP, home">
        <Logo className="h-10 w-auto" />
      </Link>

      <div className="flex items-center gap-2">
        {SOCIAL_LINKS.map(({ name, url, iconPath }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            className="w-10 h-10 flex items-center justify-center text-gray-900 hover:opacity-70 transition-opacity"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true">
              <path d={iconPath} />
            </svg>
          </a>
        ))}
      </div>
    </nav>
  );
}
