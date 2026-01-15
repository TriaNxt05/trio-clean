import "./VisitHeader.css";
import { Link, useNavigate } from "react-router-dom";

export default function VisitHeader({ activeVisit, onVisitChange }) {
  const navigate = useNavigate();

  return (
    <div className="visit-header-wrapper">

      {/* TOP ROW */}
      <div className="visit-header-top">

        {/* SUBJECT – CLICKABLE */}
        <div
          className="visit-section subject"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/subject/123-0001")}
        >
          <div className="avatar">TS</div>
          <div>
            <div className="subject-name">T-S</div>
            <div className="subject-id">Patient ID: 123-0001</div>
          </div>
        </div>

        <div className="visit-section">
          <div className="label">Partially Completed</div>
          <div className="value">08-APR-2022</div>
        </div>

        <div className="visit-section">
          <div className="label">PI: Megan Richards</div>
          <div className="link">1 contributing users</div>
        </div>

        {/* PRINT */}
        <div className="visit-actions">
          <button onClick={() => window.print()}>🖨</button>
        </div>
      </div>

      {/* VISIT TITLE BAR */}
      <div className="visit-title-bar">
        <span className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Subjects
        </span>

        <select
          value={activeVisit}
          onChange={(e) => onVisitChange(e.target.value)}
        >
          <option value="visit2">VISIT 2 : Screening 2</option>
          <option value="visit1">VISIT 1 : Baseline</option>
        </select>
      </div>

      {/* FOOTER */}
      <div className="visit-footer">
        <Link to="/visit">View Visit Details</Link>
      </div>

    </div>
  );
}
