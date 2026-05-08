import Navbar from "./Navbar";
import "./Dashboard.css";
import { useState } from "react";
function Profile() {
	const [, setSelectedPage] = useState("home");
  return (
    <>
      <Navbar setSelectedPage={setSelectedPage} />

      <div className="profile-container">
        <h2 className="profile-title">User Profile</h2>

        <div className="profile-card pdf-style">
          {/* Avatar */}
          <div className="profile-avatar">
            <div className="avatar-circle">👤</div>
          </div>

          {/* Profile details */}
          <div className="profile-details">
            <div className="profile-column">
              <p><span>Email Address</span><span>sruthi@gmail.com</span></p>
              <p><span>Office Phone</span><span>-</span></p>
              <p><span>Cell Phone</span><span>-</span></p>
              <p><span>Fax</span><span>-</span></p>
              <p><span>Professional Headline</span><span>-</span></p>
              <p><span>Preferred Language</span><span>English</span></p>
            </div>

            <div className="profile-column">
              <p><span>First Name</span><span>Sruthi</span></p>
              <p><span>Last Name</span><span>Bomminayuni</span></p>
              <p><span>Middle Name</span><span>-</span></p>
              <p><span>Credentials</span><span>-</span></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
