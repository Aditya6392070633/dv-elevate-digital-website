export default function Publication() {
  return (
    <div className="publication" aria-hidden="true">
      <div className="book-shadow">
        <div className="book-cover">
          <div className="cover-imprint">
            <span>Field Studies</span>
            <span>Vol. 01</span>
          </div>
          <div className="cover-name">
            Form
            <br />
            <i>&amp; Field</i>
          </div>
          <div className="cover-landscape">
            <b />
            <b />
            <b />
            <b />
            <b />
          </div>
          <div className="cover-footer">A visual learning workbook</div>
        </div>
      </div>
      <div className="activity-page">
        <div className="activity-rule">Activity sheet</div>
        <strong>
          Shape
          <br />
          <i>studies.</i>
        </strong>
        <div className="activity-geometry">
          {Array.from({ length: 9 }, (_, i) => (
            <b key={i} />
          ))}
        </div>
        <span>Observe, trace, repeat.</span>
      </div>
    </div>
  );
}
