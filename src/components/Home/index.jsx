import { Link } from "react-router-dom";

import Header from "../Header";
import HomeImg from "../../assets/HomeImg.svg";

import "./index.css";

const Home = () => {
  return (
    <div className="main__container">
      <Header />
      <div className="home__container">
        <img src={HomeImg} alt="assessment" className="home__img" />
        <section className="instructions__section">
          <h1 className="instructions__heading">Instructions</h1>
          <ol className="instructions__list">
            <li className="instructions__item">
              Total Questions: <span>10</span>
            </li>
            <li className="instructions__item">
              Types of Questions: <span>MCQs</span>
            </li>
            <li className="instructions__item">
              Duration: <span>10 Mins</span>
            </li>
            <li className="instructions__item">
              Marking Scheme: <span>Every Correct response, get 1 mark</span>
            </li>
            <li className="instructions__item">
              All the progress will be lost, if you reload during the assessment
            </li>
          </ol>
          <Link to="/assessment">
            <button type="button" className="assessment__btn">
              Start Assessment
            </button>
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Home;
