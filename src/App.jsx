
import "./index.css";

function App() {
  return (
    <div className="maintenance-page">
      <div className="maintenance-content">
        <h1>MRIGANKA SAIKIA</h1>

        <div className="maintenance-line"></div>

        <h2>Under Maintenance</h2>

        <p>
          I'm currently working on improving my website.
        </p>

        <p>
          Something new is coming soon.
          Please check back later!
        </p>

        <span className="maintenance-status">
          Back Soon
        </span>

        <footer>
          © {new Date().getFullYear()} Mriganka Saikia
        </footer>
      </div>
    </div>
  );
}

export default App;
