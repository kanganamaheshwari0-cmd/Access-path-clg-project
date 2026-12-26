
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p>Join AccessPath 2.0 today</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Registration backend will be connected in the next step.");
        }}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Create password" required />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" required />

          <label>Accessibility Preference</label>
          <select required defaultValue="">
            <option value="" disabled>Select your preference</option>
            <option value="wheelchair">Wheelchair User</option>
            <option value="walking">Walking Support</option>
            <option value="elderly">Elderly Assistance</option>
            <option value="none">No Special Assistance</option>
          </select>

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-bottom">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Register;
