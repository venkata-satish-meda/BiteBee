
import bitebeeLogo from "../../assets/icons/BiteBee (2).png";
import searchIcon from "../../assets/icons/search.png";
import cartIcon from "../../assets/icons/shopping_cart.png";
import notificationIcon from "../../assets/icons/notification.png";

function Navbar() {
  return (
    <nav className="d-flex justify-content-between align-items-center w-100 bg-white" style={{ height: "75px", padding: "0 5.5%", position: "sticky", top: 0, left: 0, zIndex: 1000 }}>
      
      <div className="d-flex align-items-center justify-content-start">
        <img src={bitebeeLogo} alt="BiteBee" style={{ width: "155px", height: "70px", objectFit: "contain" }} />
      </div>

      <div className="d-flex align-items-center justify-content-center" style={{ gap: "24px", margin: 0, padding: 0 }}>
        <a href="/" className="text-decoration-none" style={{ color: "#222222e9", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "15px", fontWeight: 550, lineHeight: "24px", whiteSpace: "nowrap", transition: "color 0.2s ease" }}>Home</a>
        <a href="/menu" className="text-decoration-none" style={{ color: "#222222e9", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "15px", fontWeight: 550, lineHeight: "24px", whiteSpace: "nowrap", transition: "color 0.2s ease" }}>About</a>
        <a href="/blog" className="text-decoration-none" style={{ color: "#222222e9", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "15px", fontWeight: 550, lineHeight: "24px", whiteSpace: "nowrap", transition: "color 0.2s ease" }}>Blog</a>
        <a href="/service" className="text-decoration-none" style={{ color: "#222222e9", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "15px", fontWeight: 550, lineHeight: "24px", whiteSpace: "nowrap", transition: "color 0.2s ease" }}>Service</a>
        <a href="/contact" className="text-decoration-none" style={{ color: "#222222e9", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "15px", fontWeight: 550, lineHeight: "24px", whiteSpace: "nowrap", transition: "color 0.2s ease" }}>Contact us</a>
      </div>

      <div className="d-flex align-items-center justify-content-end" style={{ gap: "18px" }}>
        <div className="d-flex align-items-center justify-content-center" style={{ width: "18px", height: "18px" }}>
          <img src={searchIcon} alt="Search" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
        </div>

        <div className="d-flex align-items-center justify-content-center" style={{ width: "18px", height: "18px" }}>
          <img src={cartIcon} alt="Shopping cart" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
        </div>

        <div className="d-flex align-items-center justify-content-center" style={{ width: "18px", height: "18px" }}>
          <img src={notificationIcon} alt="Notifications" style={{ width: "20px", height: "20px", objectFit: "contain" }} />
        </div>

        <button className="bg-white" style={{ width: "auto", height: "34px", padding: "0 13px", color: "#222222", border: "1px solid #e5af10", borderRadius: "7px", fontFamily: "Arial, Helvetica, sans-serif", fontSize: "12px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s ease" }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#e5af10"; e.currentTarget.style.color = "#ffffff"; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#ffffff"; e.currentTarget.style.color = "#222222"; }}>
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
