
import React from "react";
import "./App.css";
import AboutUs from "./AboutUs";

function App() {
  return (
    <div>
      <section className="landing-page">
        <div className="landing-content">
          <h1>Welcome to Paradise Nursery</h1>
          <p>Bring Nature Into Your Home</p>
          <button
            className="start-button"
            onClick={() => window.location.href = "#about"}
          >
            Get Started
          </button>
        </div>
      </section>

      <div id="about">
        <AboutUs />
      </div>
    </div>
  );
}

export default App;
