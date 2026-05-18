import { useContext } from "react";
import { useHistory } from "react-router-dom";

import "./index.css";
import AssessmentContext from "../../context/AssessmentContext";
import Header from "../Header";
import SubmitImage from "../../assets/results_success.svg";
import TimeOutImg from "../../assets/time out img.svg";

const Results = () => {
  const { score, time } = useContext(AssessmentContext);
  const timeTakenInSeconds = 600 - time;

  const history = useHistory();

  const minutes = Math.floor((timeTakenInSeconds / 60) % 60);
  const seconds = Math.floor(timeTakenInSeconds % 60);
  const hours = Math.floor(timeTakenInSeconds / 3600);

  const stringHours = String(hours).padStart(2, "0");
  const stringMinutes = String(minutes).padStart(2, "0");
  const stringSeconds = String(seconds).padStart(2, "0");

  // * submit view

  const renderSubmitResultView = () => {
    return (
      <div className="submit__results__section">
        <img src={SubmitImage} alt="submit" className="results__success__img" />
        <section className="submit__results__content">
          <p className="submit__results__text">
            Congrats! You completed the assessment.
          </p>
          <p className="submit__results__time__taken">
            Time taken:
            <span>
              {stringHours}:{stringMinutes}:{stringSeconds}
            </span>
          </p>
          <p className="submit__results__score">
            Your Score: <span>{score}</span>
          </p>
          <button
            type="button"
            onClick={() => history.replace("/assessment")}
            className="submit__results__btn"
          >
            Reattempt
          </button>
        </section>
      </div>
    );
  };

  // * time out view

  const renderTimeOutView = () => {
    return (
      <div className="time__out__section">
        <img src={TimeOutImg} alt="time up" className="time__out__img" />
        <section className="time__out__content">
          <h1 className="time__out__heading">Time Out</h1>
          <p className="time__out__description">
            You did not complete the assessment within the time.
          </p>
          <p className="time__out__score">
            Your Score: <span>{score}</span>
          </p>
          <button
            type="button"
            onClick={() => history.replace("/assessment")}
            className="time__out__btn"
          >
            Reattempt
          </button>
        </section>
      </div>
    );
  };

  // * main view

  const renderMainView = () => {
    if (time === 0) {
      return renderTimeOutView();
    } else {
      return renderSubmitResultView();
    }
  };

  return (
    <main>
      <Header />
      <div className="results__container">{renderMainView()}</div>
    </main>
  );
};

export default Results;
