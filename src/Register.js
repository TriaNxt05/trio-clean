import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Username auto-generate
  const generateUsername = (fname, lname) => {
    if (fname && lname) {
      setUsername(
        fname.charAt(0).toLowerCase() + lname.toLowerCase() + "01"
      );
    }
  };

  // Email validation
  const validateEmail = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(regex.test(value) ? "" : "Enter valid email");
  };

  // Password validation
  const validatePassword = (pwd) => {
    setPassword(pwd);
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    setPasswordError(
      regex.test(pwd)
        ? ""
        : "Min 8 chars, upper, lower, number & special char"
    );

    // Re-check confirm password
    if (confirmPassword && pwd !== confirmPassword) {
      setConfirmError("Passwords do not match");
    } else {
      setConfirmError("");
    }
  };

  // Confirm password validation
  const validateConfirmPassword = (value) => {
    setConfirmPassword(value);
    setConfirmError(
      value !== password ? "Passwords do not match" : ""
    );
  };

  // Submit
  const handleSignup = (e) => {
    e.preventDefault();

    if (emailError || passwordError || confirmError) {
      alert("Please fix errors");
      return;
    }

    console.log({
      firstName,
      lastName,
      username,
      email,
      password,
    });

    navigate("/login");
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSignup}>
        <h2 className="auth-title">Create Account</h2>

        <label>First Name</label>
        <input
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            generateUsername(e.target.value, lastName);
          }}
          required
        />

        <label>Last Name</label>
        <input
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
            generateUsername(firstName, e.target.value);
          }}
          required
        />

        <label>Username</label>
        <input value={username} readOnly />

        <label>Email</label>
        <input
          value={email}
          onChange={(e) => validateEmail(e.target.value)}
          required
        />
        {emailError && <p className="error">{emailError}</p>}

        <label>Password</label>
        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
            required
          />
          <span
            className="eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        {passwordError && <p className="error">{passwordError}</p>}

        <label>Confirm Password</label>
        <div className="password-box">
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => validateConfirmPassword(e.target.value)}
            required
          />
          <span
            className="eye"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </span>
        </div>
        {confirmError && <p className="error">{confirmError}</p>}

        <button
          className="primary-btn"
          disabled={emailError || passwordError || confirmError}
        >
          SIGN UP
        </button>
      </form>
    </div>
  );
}

export default Register;
