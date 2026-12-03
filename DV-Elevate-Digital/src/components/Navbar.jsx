import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { categories } from "../data/services";
import { site } from "../data/site";

const links = [
  ["/about", "About"],
  ["/portfolio", "Portfolio"],
  ["/process", "Process"],
  ["/blog", "Blog"],
];
export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const header = useRef(null),
    menuButton = useRef(null),
    serviceButton = useRef(null);
  const { pathname, hash } = useLocation();
  function close() {
    setServices(false);
    setMenu(false);
  }
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);
  useEffect(() => {
    function outside(e) {
      if (!header.current?.contains(e.target)) close();
    }
    function escape(e) {
      if (e.key === "Escape") {
        if (services) {
          setServices(false);
          serviceButton.current?.focus();
        } else if (menu) {
          close();
          menuButton.current?.focus();
        }
      }
    }
    const media = window.matchMedia("(min-width: 1024px)");
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      media.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, services]);
  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
      onClick={(e) => {
        if (e.target.closest("a")) close();
      }}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container-x nav-shell">
        <Logo variant="dark" />
        <button
          className="menu-trigger"
          ref={menuButton}
          aria-controls="site-nav"
          aria-expanded={menu}
          onClick={() => {
            setMenu(!menu);
            setServices(false);
          }}
        >
          {menu ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{menu ? "×" : "☰"}</span>
        </button>
        <nav
          className={menu ? "primary-nav is-open" : "primary-nav"}
          id="site-nav"
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            Home
          </NavLink>
          <div className="service-nav">
            <button
              ref={serviceButton}
              aria-expanded={services}
              aria-controls="services-menu"
              onClick={() => setServices(!services)}
              className={pathname.startsWith("/services") ? "active" : ""}
            >
              Services <span aria-hidden="true">⌄</span>
            </button>
            {services && (
              <div className="service-menu" id="services-menu">
                <Link className="all-services" to="/services">
                  All services
                </Link>
                {categories.map((cat) => (
                  <Link key={cat.slug} to={`/services/${cat.slug}`}>
                    {cat.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {links.map(([path, label]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
          <NavLink className="nav-brief" to="/contact">
            Start a project
          </NavLink>
          <a className="mobile-call" href={`tel:${site.phoneHref}`}>
            {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
