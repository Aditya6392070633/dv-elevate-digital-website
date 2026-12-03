import { Link } from "react-router-dom";
import Logo from "./Logo";
import { categories } from "../data/services";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="bg-ink-800 text-white pt-20 pb-8 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="container-x relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-5 text-white/60 text-sm leading-relaxed max-w-xs">
              A full-service digital agency helping ambitious brands build,
              innovate and elevate their online presence — from first sketch to
              scaled growth.
            </p>
            <a
              className="inline-block mt-5 text-sky"
              href={`https://wa.me/${site.whatsapp}`}
            >
              Message us on WhatsApp
            </a>
            {site.profiles.length > 0 && (
              <nav
                aria-label="Studio profiles"
                className="flex flex-wrap gap-4 mt-4"
              >
                {site.profiles.map((profile) => (
                  <a
                    key={profile.url}
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {profile.label}
                  </a>
                ))}
              </nav>
            )}
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5">Services</h4>
            <ul className="space-y-3 text-sm text-white/60">
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/services/${c.slug}`}
                    className="hover:text-sky transition-colors"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5">Company</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link to="/about" className="hover:text-sky transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-sky transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-sky">
                  Our process
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-sky transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-sky transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-sky transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-5">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>{site.address}</li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-sky transition-colors"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="hover:text-sky transition-colors"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} DV Elevate Digital. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-sky">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-sky">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
