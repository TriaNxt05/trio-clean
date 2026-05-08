import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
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

  const generateUsername = (fname, lname) => {
    if (fname && lname) {
      setUsername(
        fname.charAt(0).toLowerCase() + lname.toLowerCase() + "01"
      );
    }
  };

  const capitalize = (value) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  const validateEmail = (value) => {
    setEmail(value);

    const regex = /^(?=.*\d)[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value.trim()) {
      setEmailError("Email is required");
    } else if (!regex.test(value)) {
      setEmailError("Enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const validatePassword = (pwd) => {
    setPassword(pwd);

    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!regex.test(pwd)) {
      setPasswordError(
        "Min 8 chars, upper, lower, number & special char"
      );
    } else {
      setPasswordError("");
    }

    if (confirmPassword && pwd !== confirmPassword) {
      setConfirmError("Passwords do not match");
    } else {
      setConfirmError("");
    }
  };

  const validateConfirmPassword = (value) => {
    setConfirmPassword(value);
    setConfirmError(
      value !== password ? "Passwords do not match" : ""
    );
  };

  // 🚀 FINAL FIXED SIGNUP
  const handleSignup = (e) => {
	console.log("Signup clicked");
    e.preventDefault();

    if (emailError || passwordError || confirmError) {
      alert("Please fix errors");
      return;
    }

    // ✅ ALWAYS GET USERS SAFELY
	let users = [];

	try {
	  const storedUsers = localStorage.getItem("users");
	  users = storedUsers ? JSON.parse(storedUsers) : [];
	} catch (error) {
	  users = [];
	}

    // 🔍 CHECK DUPLICATE
    const exists = users.some((u) => u.email === email);

    if (exists) {
      setEmailError("You are already registered. Please login.");
      return;
    }

    // ✅ ADD NEW USER
    users.push({
      email,
      password,
      name: firstName + " " + lastName,
    });

    // 💾 SAVE BACK
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

   navigate("/login", { replace: true });
  };

  return (
    <AuthLayout title="Create Account">
      <form onSubmit={handleSignup}>

        <div className="input-group">
          <label>First Name</label>
          <input
            value={firstName}
            onChange={(e) => {
              const val = capitalize(e.target.value);
              setFirstName(val);
              generateUsername(val, lastName);
            }}
            required
          />
        </div>

        <div className="input-group">
          <label>Last Name</label>
          <input
            value={lastName}
            onChange={(e) => {
              const val = capitalize(e.target.value);
              setLastName(val);
              generateUsername(firstName, val);
            }}
            required
          />
        </div>

        <div className="input-group">
          <label>Username</label>
          <input value={username} readOnly />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => validateEmail(e.target.value)}
            onPaste={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            required
          />
          {emailError && <p className="error">{emailError}</p>}
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => validatePassword(e.target.value)}
              onPaste={(e) => {
                e.preventDefault();
                alert("Pasting is not allowed. Enter manually.");
              }}
              onCopy={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              required
            />
            <span
              className="toggle-text"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>
          {passwordError && <p className="error">{passwordError}</p>}
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <div className="password-box">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) =>
                validateConfirmPassword(e.target.value)
              }
              onPaste={(e) => {
                e.preventDefault();
                alert("Pasting is not allowed. Enter manually.");
              }}
              onCopy={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              required
            />
            <span
              className="toggle-text"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </span>
          </div>
          {confirmError && <p className="error">{confirmError}</p>}
        </div>

		<button
		  type="submit"
		  className="auth-btn"
		  disabled={emailError || passwordError || confirmError}
		>
		  SIGN UP
		</button>

      </form>
    </AuthLayout>
  );
}

export default Register;