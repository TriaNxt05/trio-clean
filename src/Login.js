import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  // 🔥 STRICT EMAIL RULE
  const emailRegex = /^(?=.*\d)[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ✅ EMAIL VALIDATION
  const validateUsername = (value) => {
    if (!value.trim()) {
      setUsernameError("Email is required");
      return false;
    } else if (!emailRegex.test(value)) {
      setUsernameError("Enter a valid email address.");
      return false;
    } else {
      setUsernameError("");
      return true;
    }
  };

  // ✅ PASSWORD VALIDATION
  const validatePassword = (value) => {
    if (!value) {
      setPasswordError("Password is required");
      return false;
    } else if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters long");
      return false;
    } else if (!/[A-Z]/.test(value)) {
      setPasswordError("Password must include at least one uppercase letter");
      return false;
    } else if (!/[a-z]/.test(value)) {
      setPasswordError("Password must include at least one lowercase letter");
      return false;
    } else if (!/[0-9]/.test(value)) {
      setPasswordError("Password must include at least one number");
      return false;
    } else if (!/[!@#$%^&*]/.test(value)) {
      setPasswordError("Password must include at least one special character");
      return false;
    } else {
      setPasswordError("");
      return true;
    }
  };

  // 🚀 LOGIN HANDLER (UPDATED)
  const handleLogin = (e) => {
    e.preventDefault();

    const isEmailValid = validateUsername(username);
	
    const isPasswordValid = validatePassword(password);

    if (!isEmailValid || !isPasswordValid) return;

    // 🔥 GET ALL USERS (ARRAY)
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    // 🔍 FIND MATCHING USER
    const user = users.find(
      (u) => u.email === username && u.password === password
    );

	if (user) {
	  // 🔐 LOGIN SUCCESS
	  localStorage.setItem("isLoggedIn", "true");

	  // 🔥 STORE NAME FOR DASHBOARD
	  localStorage.setItem("userFullName", user.name);

	  // ✅ ADD THIS LINE (THIS IS YOUR STEP-1 FIX)
	  localStorage.setItem("currentUser", JSON.stringify(user));

	  navigate("/dashboard", { replace: true });
	} else {
      setPasswordError("Invalid email or password");
    }
  };

  return (
    <AuthLayout title="Welcome Back">
      <form onSubmit={handleLogin}>

        {/* SIGNUP LINK */}
        <p style={{ marginTop: "15px", fontSize: "14px", textAlign: "center" }}>
          Don’t have an account?{" "}
          <span
            style={{
              color: "#007bff",
              cursor: "pointer",
              fontWeight: "500"
            }}
            onClick={() => navigate("/register")}
          >
            Sign Up
          </span>
        </p>

        {/* EMAIL */}
        <div className="input-group">
          <label>Email</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              validateUsername(e.target.value);
            }}
          />

          {usernameError && (
            <p style={{ color: "red", fontSize: "12px" }}>
              {usernameError}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="input-group">
          <label>Password</label>

          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePassword(e.target.value);
              }}
              onPaste={(e) => e.preventDefault()}
              onCopy={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              style={{ width: "100%", paddingRight: "60px" }}
            />
			<p
			  style={{
			    textAlign: "right",
			    fontSize: "13px",
			    color: "#007bff",
			    cursor: "pointer",
			    marginTop: "5px"
			  }}
			  onClick={() => navigate("/forgot-password")}
			>
			  Forgot Password?
			</p>

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "13px",
                color: "#007bff",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {passwordError && (
            <p style={{ color: "red", fontSize: "12px" }}>
              {passwordError}
            </p>
          )}
        </div>

        <button type="submit" className="auth-btn">
          Login
        </button>

      </form>
    </AuthLayout>
  );
}

export default Login;