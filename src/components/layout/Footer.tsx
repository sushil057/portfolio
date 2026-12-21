import { Link } from "react-router-dom";

import { siteConfig, socialLinks } from "../../data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-ink" href={`mailto:${siteConfig.email}`}>
            Email
          </a>
          <Link className="hover:text-ink" to="/contact">
            Contact
          </Link>
          <a className="hover:text-ink" href={socialLinks.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            className="hover:text-ink"
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-ink"
            href={socialLinks.facebook}
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
