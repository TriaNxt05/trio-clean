import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = () => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const userIndex = users.findIndex(
      (u) => u.email === email
    );

    if (userIndex === -1) {
      setMessage("Email not registered");
      return;
    }

    // 🔐 Update password
    users[userIndex].password = newPassword;

    localStorage.setItem("users", JSON.stringify(users));

    setMessage("Password updated successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Reset Password</h2>

      <input
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleReset}>
        Reset Password
      </button>

      <p style={{ color: "red" }}>{message}</p>
    </div>
  );
}

export default ForgotPassword;