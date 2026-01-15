
import SubjectsTab from "./SubjectsTab";
import "./StudyDetails.css";

function StudyDetails() {
 

  return (
    <div className="studies-wrapper">

      {/* HEADER */}
	  <div className="study-detail-header">
	    <div className="study-title">
	      <div className="study-id">747-303</div>
	      <div className="study-name">OBETICHOLIC ACID (OCA)</div>
	    </div>

	    <div className="study-org">
	      <strong>Test Organization</strong>
	      <p>Cambridge, MA</p>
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

      {/* ✅ CRIO SUBJECTS MODULE */}
      <SubjectsTab />

    </div>
  );
}

export default StudyDetails;
