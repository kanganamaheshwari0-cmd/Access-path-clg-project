
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">AccessPath<span> 2.0</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">SMART ACCESSIBILITY NAVIGATION</p>
          <h1>Every Path Should Be <span>Accessible.</span></h1>
          <p className="description">
            Find safer and more accessible routes with intelligent
            navigation designed for everyone.
          </p>
          <Link to="/register">
            <button className="start-btn">Explore AccessPath</button>
          </Link>
        </div>

        <div className="hero-image">
          <div className="image-circle">♿</div>
          <h3>Accessibility for Everyone</h3>
          <p>Making every journey easier and safer.</p>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Our Key Features</h2>
        <p>Technology that makes navigation accessible.</p>

        <div className="feature-container">
          <div className="feature-card">
            <h3>Smart Navigation</h3>
            <p>Find routes according to your accessibility needs.</p>
          </div>
          <div className="feature-card">
            <h3>AI Obstacle Detection</h3>
            <p>Identify road obstacles using AI-powered detection.</p>
          </div>
          <div className="feature-card">
            <h3>Community Reports</h3>
            <p>Report and verify accessibility problems.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About AccessPath 2.0</h2>
        <p>
          AccessPath 2.0 is an AI-powered accessibility intelligence
          and smart navigation system that helps people find safer
          and more accessible routes.
        </p>
      </section>

      <footer>
        © 2026 AccessPath 2.0 | Accessible Navigation for Everyone
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
