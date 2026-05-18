import NotFoundImg from "../../assets/not found img.svg";

const NotFound = () => (
  <div className="not__found__container">
    <img src={NotFoundImg} alt="not found" className="not__found__img" />
    <h1 className="not__found__heading">Page Not Found</h1>
    <p className="not__found__description">
      We are sorry, the page you requested could not be found
    </p>
  </div>
);

export default NotFound;
