import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Dashboard.css";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return ( 
    <div className="navbar">
      <div className="logo" onClick={() => navigate("/dashboard")}>
        TRIO
      </div>

      <div className="user-menu">
        <span
          className="welcome"
          onClick={() => setOpen(!open)}
        >
          Welcome Sruthi ▾
        </span>

		
        {open && (
          <div className="dropdown">
            <div onClick={() => navigate("/profile")}>
              Account Profile
            </div>
            <div>Account Security</div>
            <div onClick={() => navigate("/login")}>
              Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
