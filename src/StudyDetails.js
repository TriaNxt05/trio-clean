import { useParams } from "react-router-dom";
import { useState } from "react";
import SubjectsTab from "./SubjectsTab";
import "./StudyDetails.css";

function StudyDetails() {

  const { code } = useParams();

  // ✅ SHOW/HIDE SUBJECTS TABLE
  const [showSubjects, setShowSubjects] = useState(false);

  // ✅ DYNAMIC STUDY DATA
  const studyData = {
    "747-303": {
      title: "OBETICHOLIC ACID (OCA)",
      org: "Test Organization",
      location: "Cambridge, MA"
    },

    "05151": {
      title: "SeptiTest",
      org: "Test Organization",
      location: "Cambridge, MA"
    }
  };

  // ✅ CURRENT SELECTED STUDY
  const currentStudy = studyData[code];

  return (
    <div className="studies-wrapper">

      {/* HEADER */}
      <div className="study-detail-header">

        <div className="study-title">

          {/* ✅ DYNAMIC STUDY ID */}
          <div className="study-id">
            {code}
          </div>

          {/* ✅ DYNAMIC STUDY NAME */}
          <div className="study-name">
            {currentStudy?.title}
          </div>

        </div>

        {/* RIGHT SIDE */}
		<div className="study-org-header">

		  <div className="study-org">

		    <strong>
		      {currentStudy?.org}
		    </strong>

		    <p>
		      {currentStudy?.location}
		    </p>

		  </div>

		  <button
		    className="study-dropdown-btn"
		    onClick={() => setShowSubjects(!showSubjects)}
		  >
		    ▼
		  </button>

		</div>
      </div>

      {/* TABS */}
      <div className="study-tabs">
        <div className="tab active">Subjects</div>
        <div className="tab">Progress Notes</div>
        <div className="tab">Comments</div>
        <div className="tab">Files</div>
        <div className="tab">Logs</div>
        <div className="tab">eReg</div>
      </div>

      {/* ✅ SUBJECTS TABLE HIDDEN INITIALLY */}
      {showSubjects && <SubjectsTab />}

    </div>
  );
}

export default StudyDetails;