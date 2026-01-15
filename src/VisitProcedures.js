import { useState } from "react";
import "./VisitProcedures.css";

export default function VisitProcedures() {
  const [activeProcedure, setActiveProcedure] = useState("inclusion");

  return (
    <div className="visit-procedures-wrapper">

      {/* LEFT BLUE COLUMN */}
      <div className="procedures-left">

        <div
          className={`procedure-item ${activeProcedure === "inclusion" ? "active" : ""}`}
          onClick={() => setActiveProcedure("inclusion")}
        >
          ✓ Inclusion Criteria
        </div>

        <div
          className={`procedure-item ${activeProcedure === "exclusion" ? "active" : ""}`}
          onClick={() => setActiveProcedure("exclusion")}
        >
          ✓ Exclusion Criteria
        </div>

        <div
          className={`procedure-item ${activeProcedure === "demographics" ? "active" : ""}`}
          onClick={() => setActiveProcedure("demographics")}
        >
          Demographics
        </div>

        <div
          className={`procedure-item ${activeProcedure === "medical" ? "active" : ""}`}
          onClick={() => setActiveProcedure("medical")}
        >
          ✓ Medical History
        </div>

        <div
          className={`procedure-item ${activeProcedure === "surgical" ? "active" : ""}`}
          onClick={() => setActiveProcedure("surgical")}
        >
          Surgical History
        </div>

        <div
          className={`procedure-item ${activeProcedure === "adverse" ? "active" : ""}`}
          onClick={() => setActiveProcedure("adverse")}
        >
          ! Adverse Events
        </div>

        <div
          className={`procedure-item ${activeProcedure === "bmi" ? "active" : ""}`}
          onClick={() => setActiveProcedure("bmi")}
        >
          Ht/Wt/BMI (ins/lbs)
        </div>

      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="procedures-right">

        {activeProcedure === "inclusion" && (
          <>
            <div className="procedure-header">✓ Inclusion Criteria</div>
            <div className="procedure-body">
              <p><b>1. INCLUSION CRITERIA</b> — Yes</p>
              <p className="meta">Kristen Bosse, 30-Jul-2019 16:08</p>
            </div>
          </>
        )}

        {activeProcedure === "exclusion" && (
          <>
            <div className="procedure-header">✓ Exclusion Criteria</div>
            <div className="procedure-body">
              <p>No exclusion criteria violated.</p>
            </div>
          </>
        )}

        {activeProcedure === "demographics" && (
          <>
            <div className="procedure-header">Demographics</div>
            <div className="procedure-body">
              <p>Age, Gender, Ethnicity details here</p>
            </div>
          </>
        )}

        {activeProcedure === "medical" && (
          <>
            <div className="procedure-header">✓ Medical History</div>
            <div className="procedure-body">
              <p>Patient medical history details</p>
            </div>
          </>
        )}

        {activeProcedure === "surgical" && (
          <>
            <div className="procedure-header">Surgical History</div>
            <div className="procedure-body">
              <p>No surgical history recorded</p>
            </div>
          </>
        )}

        {activeProcedure === "adverse" && (
          <>
            <div className="procedure-header">Adverse Events</div>
            <div className="procedure-body">
              <p>No adverse events reported</p>
            </div>
          </>
        )}

        {activeProcedure === "bmi" && (
          <>
            <div className="procedure-header">Ht/Wt/BMI</div>
            <div className="procedure-body">
              <p>Height, Weight and BMI values</p>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
