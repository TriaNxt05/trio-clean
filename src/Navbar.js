import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Dashboard.css";
import "./Navbar.css";

function Navbar({ name, setSelectedPage, searchText, setSearchText }) {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const institutions = [
    "Hospital A",
    "Clinic B",
    "City Hospital",
    "Apollo",
    "Global Care"
  ];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  // ✅ NEW FUNCTION ADDED
  const handleHomeClick = () => {

    if (setSelectedPage) {
      setSelectedPage("home");
    }
  };
  // ✅ NEW FUNCTION ADDED
  const handleDashboardClick = () => {

    if (setSelectedPage) {
      setSelectedPage("dashboard");
    }

    navigate("/dashboard");
  };

  return (
    <div className="navbar">

      {/* LEFT SIDE */}
      <div className="nav-left">

        {/* LOGO */}
        <div
          className="logo"
          onClick={handleHomeClick}
        >
          TriaNXT
        </div>

        {/* FILTERS */}
        <div className="nav-filters">

          {/* Institution */}
          <div className="search-dropdown">
            <input
              type="text"
              placeholder="Institution"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            />

            {showDropdown && (
              <div className="dropdown-list">
                {institutions
                  .filter((item) =>
                    item.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((item, index) => (
                    <div
                      key={index}
                      className="dropdown-item"
                      onClick={() => {
                        setSearchTerm(item);
                        setShowDropdown(false);
                      }}
                    >
                      {item}
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* PI */}
          <select className="nav-dropdown">
            <option>PI</option>
          </select>

          {/* Studies */}
          <select className="nav-dropdown">
            <option>Studies</option>
          </select>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        {/* 🔍 MODERN SEARCH BAR */}
        <div className="search-pill">
          <i className="search-icon"></i>

          <input
            type="text"
            placeholder="Describe your issue"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        {/* ✅ UPDATED */}
        <span onClick={handleHomeClick}>Home</span>

        {/* ✅ UPDATED */}
        <span onClick={handleDashboardClick}>eSource</span>

        <span onClick={() => navigate("/about")}>About</span>

        <span>Live Chat Now</span>

        <div className="user-menu">

          <span
            className="welcome"
            onClick={() => setOpen(!open)}
          >
            Welcome {name || "User"} ▾
          </span>

          {open && (
            <div className="dropdown">

              <div onClick={() => navigate("/profile")}>
                Account Profile
              </div>

              <div>
                Account Security
              </div>

              <div onClick={handleLogout}>
                Logout
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Navbar;