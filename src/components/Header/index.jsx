import Cookies from "js-cookie";
import { useHistory } from "react-router-dom";

import WebsiteLogo from "../../assets/weblogo.svg";
import "./index.css";

const Header = () => {
  const history = useHistory();
  const handleLogout = () => {
    Cookies.remove("jwt_token");
    history.replace("/login");
  };

  return (
    <nav className="navbar">
      <img src={WebsiteLogo} alt="website logo" className="website__logo" />
      <button type="button" onClick={handleLogout} className="logout__btn">
        Logout
      </button>
    </nav>
  );
};

export default Header;
