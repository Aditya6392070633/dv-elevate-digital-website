import { Link } from "react-router-dom";
import ServiceArt from "./ServiceArt";
export function CategoryCard({ cat }) {
  return (
    <Link className="catalog-card" to={`/services/${cat.slug}`}>
      <div className="catalog-media">
        <ServiceArt item={cat} />
      </div>
      <div>
        <h3>{cat.title}</h3>
        <p>{cat.desc}</p>
        <span>Explore services</span>
      </div>
    </Link>
  );
}
export function ServiceItemCard({ service, categorySlug }) {
  return (
    <Link
      className="catalog-card"
      to={`/services/${categorySlug}/${service.slug}`}
    >
      <div className="catalog-media">
        <ServiceArt item={service} />
      </div>
      <div>
        <h3>{service.title}</h3>
        <p>{service.excerpt}</p>
        <span>Service details</span>
      </div>
    </Link>
  );
}
