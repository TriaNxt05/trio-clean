import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

const studies = [
  {
    code: "747-303",
    name: "OBETICHOLIC ACID (OCA)",
    location: "Cambridge, MA",
    enrolled: 1,
  },
  {
    code: "05151", 
    name: "SeptiTest",
    location: "Cambridge, MA",
    enrolled: 8, 
  },
  {
    code: "ABC2468",
    name: "Headaches",
    location: "Training",
    enrolled: 10,
  },
  {
    code: "Test Protocol",
    name: "test",
    location: "Cambridge, MA",
    enrolled: 41,
  },
];

function Studies() {
  const navigate = useNavigate();

  return (
    <div className="studies-wrapper">
      <h2 className="studies-title">My Studies (7)</h2>

      <div className="studies-grid">
        {studies.map((study) => (
          <div
            key={study.code}
            className="study-card"
            onClick={() => navigate(`/study/${study.code}`)}
          >
            <div className="study-header">{study.code}</div>

            <div className="study-body">
              <div className="study-logo">TRIO</div>

              <div className="study-name">
                {study.name}
              </div>

              <div className="study-row">
                {study.location}
              </div>

              <div className="enrolled">
                {study.enrolled} ENROLLED
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Studies;
