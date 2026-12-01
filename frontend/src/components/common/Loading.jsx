import "./Loading.css";
import bitebeeLogo from "../../assets/icons/BiteBee (2).png";

function Loading() {
  return (
    <div className="loading-screen">
      <div className="loading-content">

        <img
          src={bitebeeLogo}
          alt="BiteBee Logo"
          className="loading-logo"
        />

        <div className="bee-animation">
          <div className="infinity-track"></div>
          <div className="flying-bee">🐝</div>
          <div className="bee-dot dot-one"></div>
          <div className="bee-dot dot-two"></div>
        </div>

        <p className="loading-text">
          Preparing something delicious...
        </p>

      </div>
    </div>
  );
}

export default Loading;