import {
  FaHome,
  FaGift,
  FaFileInvoice,
  FaMoneyBillWave,
  FaUser
} from "react-icons/fa";

function BottomNav() {
  return (
    <div className="bottom-nav">

      <div className="nav-item">
        <FaHome />
        <span>Home</span>
      </div>

      <div className="nav-item">
        <FaGift />
        <span>Rewards</span>
      </div>

      <div className="nav-item active-nav">
        <FaFileInvoice />
        <span>Loans</span>
      </div>

      <div className="nav-item">
        <FaMoneyBillWave />
        <span>Earn</span>
      </div>

      <div className="nav-item">
        <FaUser />
        <span>Profile</span>
      </div>

    </div>
  );
}

export default BottomNav;