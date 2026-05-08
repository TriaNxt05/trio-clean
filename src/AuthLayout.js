import "./Auth.css";
import logo from "./assets/tria-bng-logo.png";   // or your Tria logo file
export default function AuthLayout({ title, children }) {
  return (
    <div className="auth-page"y> 

      <div className="overlay"></div>

      <div className="auth-card">

        <img src={logo} alt="TriaNxt" className="logo" />

        <h2 className="auth-title">{title}</h2>

        {children}

        <p className="auth-footer">
          Your data is securely protected 🛡️
        </p>

      </div>
    </div>
  );
}