import { useState } from "react";
import { useHistory, Redirect } from "react-router-dom";
import Cookies from "js-cookie";

import LoginLogo from "../../assets/Login logo.svg";
import "./index.css";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [showErrorMsg, setShowErrorMsg] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const history = useHistory();

  // * onChange event
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // * on success api call
  const handleSuccess = (jwtToken) => {
    Cookies.set("jwt_token", jwtToken, { expires: 30, path: "/" });
    history.replace("/");
  };

  // * on failure api call
  const handleFailure = (errMsg) => {
    setErrorMsg(errMsg);
    setShowErrorMsg(true);
  };

  // * on submit form data

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const options = {
        method: "POST",
        body: JSON.stringify(formData),
      };
      const response = await fetch("https://apis.ccbp.in/login", options);
      const data = await response.json();
      response.ok
        ? handleSuccess(data.jwt_token)
        : handleFailure(data.error_msg);
      console.log(data);
      console.log(formData);
    } catch (err) {
      console.log("from login page:", err);
    }
  };

  // * token availability check
  const token = Cookies.get("jwt_token");
  if (token !== undefined) {
    return <Redirect to="/" />;
  }

  return (
    <div className="container">
      <div className="login__container">
        <img src={LoginLogo} alt="login website logo" />

        {/* form input  */}
        <form onSubmit={handleSubmit} className="login__form">
          {/* username section */}
          <section className="input__section">
            <label htmlFor="username" className="input__label">
              USERNAME
            </label>
            <input
              type="text"
              name="username"
              id="username"
              value={formData.username}
              onChange={handleChange}
              className="user__input"
              placeholder="Enter a Username"
            />
          </section>

          {/* password section */}
          <section className="input__section">
            <label htmlFor="password" className="input__label">
              PASSWORD
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              onChange={handleChange}
              value={formData.password}
              className="user__input"
              placeholder="Enter a Password"
            />
          </section>

          {/* show password section */}
          <section className="show__password__section">
            <input
              type="checkbox"
              name="show-password"
              id="show-password"
              className="show__password__input"
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            <label htmlFor="show-password" className="show__password__section">
              Show Password
            </label>
          </section>

          {/* login button */}
          <button type="submit" className="login__btn">
            Login
          </button>

          {/* showing error message */}
          {showErrorMsg && <p className="error__msg">*{errorMsg}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
