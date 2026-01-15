import { useState } from "react";
import VisitHeader from "./VisitHeader";
import VisitProcedures from "./VisitProcedures";

export default function VisitDetails() {
  const [activeVisit, setActiveVisit] = useState("visit2");

  return (
    <>
      <VisitHeader
        activeVisit={activeVisit}
        onVisitChange={setActiveVisit}
      />

      <VisitProcedures activeVisit={activeVisit} />
    </>
  );
}
