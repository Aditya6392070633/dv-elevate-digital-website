import SiteImage from "./SiteImage";
import Publication from "./Publication";
export default function ServiceArt({ item, ...props }) {
  if (item.slug === "educational-book-design")
    return (
      <div
        className="service-publishing"
        aria-label="Educational workbook design concept"
        role="img"
      >
        <Publication />
      </div>
    );
  if (["custom-school-erp", "education-publishing"].includes(item.slug))
    return (
      <div
        className="service-erp"
        role="img"
        aria-label="Illustration of school administration modules"
      >
        <div>
          <small>School operations</small>
          <strong>Campus desk</strong>
          <div className="erp-modules">
            {["Admissions", "Attendance", "Fees", "Reports"].map((m, i) => (
              <span key={m}>
                <i aria-hidden="true">{["◎", "▧", "◒", "▤"][i]}</i>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  return <SiteImage src={item.image} alt={item.title} {...props} />;
}
