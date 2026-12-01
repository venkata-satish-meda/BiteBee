
import "bootstrap/dist/css/bootstrap.min.css";  
import cartIcon from "../../assets/icons/shopping_cart.png";

function HeroSection() {
  return (
    <div className="d-flex align-items-center justify-content-center w-100" style={{ height: "450px" }}>
      <div className="d-flex align-items-center justify-content-center h-100 w-50 border border-5 border-white">
        <div className="container-fluid p-0 d-flex justify-content-center">
          <img src="../src/assets/images/Allustration.png" alt="allustration" style={{ height: "450px" }} />
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-center h-100 w-50 border border-5 border-white">
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, width: "400px", fontSize: "39px", lineHeight: 1.5, letterSpacing: 0, textTransform: "capitalize" }}>
          <h1 style={{ font: "inherit", margin: 0 }}>
            Happy with <span style={{ color: "#e5af10" }}>delicious food</span> and get new experiences with asian food
          </h1>

          <p style={{ width: "100%", maxWidth: "400px", marginTop: "15px", fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 400, fontStyle: "normal", lineHeight: "24px", letterSpacing: 0, color: "#666666", textAlign: "left", textTransform: "none" }}>
            Exploring new food with different traditions from all Asian countries,
            especially Cambodia. Discover delicious dishes at great prices and enjoy
            a wonderful food experience with us.
          </p>

          <div className="d-flex align-items-center" style={{ gap: "15px", marginTop: "25px" }}>
            <button className="d-flex align-items-center justify-content-center" style={{ gap: "10px", padding: "12px 20px", borderRadius: "7px", fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 550, color: "#262626", backgroundColor: "#e5af10", border: "1px solid #e5af10", cursor: "pointer", transition: "0.2s ease" }} onMouseEnter={e => e.currentTarget.style.backgroundColor = "#c99700"} onMouseLeave={e => e.currentTarget.style.backgroundColor = "#e5af10"}>
              Order Food
              <span className="d-flex align-items-center">
                <img src={cartIcon} alt="Cart" style={{ width: "18px", height: "18px", objectFit: "contain" }} />
              </span>
            </button>

            <button className="d-flex align-items-center justify-content-center" style={{ gap: "10px", padding: "12px 20px", borderRadius: "7px", fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 550, color: "#222222", backgroundColor: "#ffffff", border: "1px solid #e5af10", cursor: "pointer", transition: "0.2s ease" }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#e5af10"; e.currentTarget.style.color = "#ffffff"; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#ffffff"; e.currentTarget.style.color = "#222222"; }}>
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
