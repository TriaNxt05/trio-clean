import { useParams } from "react-router-dom";

export default function SubjectProfile() {
  const { id } = useParams();

  return (
    <div style={{ padding: "20px" }}>

      {/* HEADER */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#ccc"
          }}
        ></div>

        <div>
          <h3>T-S {id}</h3>
          <p>Subject ID: {id}</p>
        </div>

        <div style={{ marginLeft: "auto" }}>
          <p><b>Sex:</b> Female</p>
          <p><b>DOB:</b> 04-Mar-1958</p>
        </div>
      </div>

      <hr />

      {/* TABS */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <b>Visit Schedule</b>
        <span>Progress Notes</span>
        <span>Logs</span>
      </div>

      {/* VISIT SCHEDULE TABLE */}
      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Visit</th>
            <th>Status</th>
            <th>Visit Date</th>
            <th>User</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>UNSCHEDULED VISIT</td>
            <td>Completed offline</td>
            <td>25-JUL-2021</td>
            <td>Megan Richards</td>
          </tr>

          <tr>
            <td>UNSCHEDULED VISIT</td>
            <td>Completed Visit</td>
            <td>26-JAN-2022</td>
            <td>Hannah Kulkarni</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
