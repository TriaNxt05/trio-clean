import { useState } from "react";

export default function Visit1Baseline() {
  const [activeProcedure, setActiveProcedure] = useState("inclusion");

  return (
    <div className="visit-procedures-wrapper">

      {/* LEFT BLUE COLUMN */}
      <div className="procedures-left">

        <div
          className={`procedure-item ${activeProcedure === "inclusion" ? "active complete" : "complete"}`}
          onClick={() => setActiveProcedure("inclusion")}
        >
          ✔ Inclusion Criteria
        </div>

        <div
          className={`procedure-item ${activeProcedure === "exclusion" ? "active complete" : "complete"}`}
          onClick={() => setActiveProcedure("exclusion")}
        >
          ✔ Exclusion Criteria
        </div>

        <div
          className={`procedure-item ${activeProcedure === "demographics" ? "active" : ""}`}
          onClick={() => setActiveProcedure("demographics")}
        >
          Demographics
        </div>

        <div
          className={`procedure-item ${activeProcedure === "medical" ? "active complete" : "complete"}`}
          onClick={() => setActiveProcedure("medical")}
        >
          ✔ Medical History
        </div>

        <div
          className={`procedure-item ${activeProcedure === "surgical" ? "active" : ""}`}
          onClick={() => setActiveProcedure("surgical")}
        >
          Surgical History
        </div>

        <div
          className={`procedure-item ${activeProcedure === "adverse" ? "active partial" : "partial"}`}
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

      {/* RIGHT CONTENT */}
      <div className="procedures-right">

        {/* ORANGE HEADER */}
        <div className="procedure-header">
          <span>
            {activeProcedure === "demographics"
              ? "Demographics"
              : "✔ Inclusion Criteria"}
          </span>
          <span className="external-icon">↗</span>
        </div>

        <div className="procedure-body">

          {/* INCLUSION */}
          {activeProcedure === "inclusion" && (
            <>
              <div className="instructions">Instructions</div>

              <div className="question-row">
                <div>
                  <strong>1. INCLUSION CRITERIA</strong>
                </div>
                <div>
                  <span className="answer-yes">Yes</span><br />
                  <span className="meta">
                    Kristen Bosse, 30-Jul-2019 16:08
                  </span>
                </div>
              </div>

              <div className="answer-totals">
                <div className="totals-title">ANSWER TOTALS</div>
                <div className="totals-grid">
                  <div>
                    <div className="label">Yes</div>
                    <div className="value">1</div>
                  </div>
                  <div>
                    <div className="label">No</div>
                    <div className="value">0</div>
                  </div>
                  <div>
                    <div className="label">N/A</div>
                    <div className="value">0</div>
                  </div>
                  <div>
                    <div className="label">Pending</div>
                    <div className="value">0</div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* EXCLUSION */}
          {activeProcedure === "exclusion" && (
            <div>No exclusion criteria violated.</div>
          )}

          {/* DEMOGRAPHICS (YOUR IMAGE OUTPUT) */}
          {activeProcedure === "demographics" && (
            <>
              <div className="question-row incomplete">
                <div className="question-label error">* Gender</div>
                <div className="question-value">--</div>
              </div>

              <div className="question-row incomplete">
                <div className="question-label error">* Ethnicity</div>
                <div className="question-value">--</div>
              </div>

              <div className="question-row incomplete">
                <div className="question-label error">* Race</div>
                <div className="question-value">--</div>
              </div>

              {/* FILLED VALUE WITH AUDIT */}
              <div className="question-row filled">
                <div>
                  <strong>Male</strong>
                  <div className="audit">
                    Raymond Nomizu, 08-FEB-2017 9:18 AM
                  </div>
                </div>
              </div>

              <div className="audit-link">
                view audit trail (2) ▾
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
