import React, { useState } from "react";
import buni from "./buni.png";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleSignup = () => {
    setIsLoggedIn(true);
    setShowSignup(false);
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={buni} alt="Bunnix Logo" className="logo-img" />
          <h2>Bunnix</h2>
        </div>

        <div className="navbar-links">
          <a href="#why">Why Choose Us</a>
          <a href="#how">How It Works</a>
        </div>

        <div className="navbar-auth">
          {!isLoggedIn ? (
            <>
              <button onClick={() => setShowLogin(true)}>Login</button>
              <button onClick={() => setShowSignup(true)}>Sign Up</button>
            </>
          ) : (
            <div className="account-icon">👤</div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <img src={buni} className="bunnix-img" alt="logo" />
        <h1>Your Personal AI Bunny Assistant 🐰</h1>
        <p>Smart. Cute. Always ready to help you learn and grow.</p>
      </header>

      {/* Why Choose Us */}
      <section id="why" className="why-choose">
        <h2>Why Choose Bunnix?</h2>
        <p>Because it’s more than just a chatbot — it’s your personal AI friend.</p>
        <ul>
          <li>✨ Cute & Friendly Personality</li>
          <li>📚 Helps You Learn Anything</li>
          <li>🌍 Supports Multiple Languages</li>
          <li>⚡ Fast & Reliable AI Responses</li>
        </ul>
      </section>

      {/* How It Works */}
      <section id="how" className="how-it-works">
        <h2>How It Works?</h2>
        <p>Bunnix is designed to make AI feel personal and fun:</p>
        <ol>
          <li>Sign up and create your account 📝</li>
          <li>Start chatting with Bunnix 🐇</li>
          <li>Learn, explore, and grow 🚀</li>
        </ol>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Bunnix. Made with ❤️ by Bunnii.</p>
      </footer>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal">
          <div className="modal-content">
            <h2>Login</h2>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button onClick={handleLogin}>Login</button>
            <button className="close" onClick={() => setShowLogin(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignup && (
        <div className="modal">
          <div className="modal-content">
            <h2>Sign Up</h2>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button onClick={handleSignup}>Sign Up</button>
            <button className="close" onClick={() => setShowSignup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
