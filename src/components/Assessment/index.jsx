import { useEffect, useState, useContext } from "react";
import Cookies from "js-cookie";
import { useHistory } from "react-router-dom";
import Loader from "react-loader-spinner";

import "./index.css";
import Header from "../Header";
import AssessmentContext from "../../context/AssessmentContext";
import FailureViewImg from "../../assets/failure view img.svg";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  loading: "LOADING",
};

const Assessment = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [questionsData, setQuestionsData] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [count, setCount] = useState(600);
  const history = useHistory();

  const { setScore, setTime } = useContext(AssessmentContext);

  // * api call function

  const fetchAssessmentData = async () => {
    try {
      const jwtToken = Cookies.get("jwt_token");
      const api = "https://apis.ccbp.in/assess/questions";
      const options = {
        method: "GET",
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      };
      setApiStatus(apiStatusConstants.loading);
      const response = await fetch(api, options);
      if (response.ok) {
        const fetchedData = await response.json();
        console.log("fetched data:", fetchedData);
        const formattedData = fetchedData.questions.map((eachQuestion) => ({
          id: eachQuestion.id,
          optionsType: eachQuestion.options_type,
          questionText: eachQuestion.question_text,
          options: eachQuestion.options.map((eachOption) => ({
            id: eachOption.id,
            text: eachOption.text,
            isCorrect: eachOption.is_correct,
            imageUrl: eachOption.image_url,
          })),
        }));
        setQuestionsData(formattedData);
        setApiStatus(apiStatusConstants.success);
        console.log("formattedData: ", formattedData);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (err) {
      console.error(`error from assessment:`, err);
      setApiStatus(apiStatusConstants.failure);
    }
  };

  //* useEffect() for api get

  useEffect(() => {
    fetchAssessmentData();
  }, []);

  // * use effect () for timer

  useEffect(() => {
    const timerId = setInterval(
      () =>
        setCount((prevCount) => {
          if (prevCount === 0) {
            clearInterval(timerId);
            return 0;
          } else {
            return prevCount - 1;
          }
        }),
      1000,
    );

    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    if (questionsData.length > 0) {
      const activeQuestion = questionsData[currentQuestionIndex];

      if (
        activeQuestion.optionsType === "SINGLE_SELECT" &&
        userAnswers[activeQuestion.id] === undefined
      ) {
        setUserAnswers((prevAnswers) => ({
          ...prevAnswers,
          [activeQuestion.id]: activeQuestion.options[0].id,
        }));
      }
    }
  }, [currentQuestionIndex, questionsData]);

  // * onSubmitAssessment ()

  const onSubmitAssessment = () => {
    let calculatedScore = 0;

    questionsData.forEach((eachQuestion) => {
      const selectedOptionId = userAnswers[eachQuestion.id];
      if (selectedOptionId !== undefined) {
        const selectedOption = eachQuestion.options.find(
          (eachOption) => eachOption.id === selectedOptionId,
        );
        if (selectedOption.isCorrect === "true") {
          calculatedScore += 1;
        }
      }
    });

    setScore(calculatedScore);
    setTime(count);

    history.replace("/results");
  };

  // * auto submit when timer completed.

  useEffect(() => {
    if (count === 0) {
      onSubmitAssessment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  // * formatting timer variables.

  const minutes = Math.floor((count / 60) % 60);
  const seconds = Math.floor(count % 60);
  const hours = Math.floor(count / 3600);

  const stringHours = String(hours).padStart(2, "0");
  const stringMinutes = String(minutes).padStart(2, "0");
  const stringSeconds = String(seconds).padStart(2, "0");

  // * rendering success view

  const renderSuccessView = () => {
    if (questionsData.length === 0) {
      return null;
    }
    const activeQuestion = questionsData[currentQuestionIndex];

    const answeredCount = Object.keys(userAnswers).length;
    const unAnsweredCount = questionsData.length - answeredCount;

    const handleNextQuestion = (optionId) => {
      const currentQuestionId = activeQuestion.id;
      setUserAnswers((prevAnswers) => ({
        ...prevAnswers,
        [currentQuestionId]: optionId,
      }));
    };
    const currentQuestionId = activeQuestion.id;
    const selectedOptions = userAnswers[currentQuestionId];

    // * rendering options view

    const renderOptionsView = () => {
      switch (activeQuestion.optionsType) {
        case "DEFAULT":
          return (
            <ul className="active__question__default--options">
              {activeQuestion.options.map((eachOption) => (
                <li
                  className="default__option"
                  key={eachOption.id}
                  data-selectedoption={selectedOptions === eachOption.id}
                >
                  <button
                    type="button"
                    className="default__option--btn"
                    onClick={() => handleNextQuestion(eachOption.id)}
                  >
                    {eachOption.text}
                  </button>
                </li>
              ))}
            </ul>
          );
        case "IMAGE":
          return (
            <ul className="active__question__image--options">
              {activeQuestion.options.map((eachOption) => (
                <li className="image__option" key={eachOption.id}>
                  <button
                    type="button"
                    className="image__option--btn"
                    onClick={() => handleNextQuestion(eachOption.id)}
                  >
                    <img
                      src={eachOption.imageUrl}
                      alt={eachOption.text}
                      className="image__option--img"
                      data-selectedoption={selectedOptions === eachOption.id}
                    />
                  </button>
                </li>
              ))}
            </ul>
          );
        case "SINGLE_SELECT":
          return (
            <select
              name="single_select"
              id="single_select"
              value={selectedOptions || ""}
              onChange={(event) => handleNextQuestion(event.target.value)}
              className="single__select"
            >
              {activeQuestion.options.map((eachOptions) => (
                <option
                  value={eachOptions.id}
                  key={eachOptions.id}
                  className="single_select--option"
                >
                  {eachOptions.text}
                </option>
              ))}
            </select>
          );

        default:
          return null;
      }
    };

    return (
      <div className="assessment__container">
        {/* timer left section */}

        <section className="time__left__section">
          <p className="time__left__heading">Time Left</p>
          <p className="time__left--counter">
            {stringHours}:{stringMinutes}:{stringSeconds}
          </p>
        </section>

        <div className="middle__body">
          {/* answered and unanswered counters section */}

          <section className="counters__section">
            <p className="answered__count--section">
              <span>{answeredCount}</span> Answered Questions
            </p>
            <p className="unanswered__count--section">
              <span>{unAnsweredCount}</span> Unaswered Questions
            </p>
          </section>

          <hr />
          {/* question numbers navigation section */}

          <section className="navi__grid">
            <h1 className="navi__grid__heading">Questions (10)</h1>
            <ul className="navi__grid__list">
              {questionsData.map((eachQuestion, index) => {
                const isActive = currentQuestionIndex == index;
                const isAnswered = userAnswers[eachQuestion.id] !== undefined;

                return (
                  <li
                    className="navi__grid--item"
                    key={eachQuestion.id}
                    data-active={isActive ? "true" : "false"}
                    data-answered={isAnswered ? "true" : "false"}
                  >
                    <button
                      type="button"
                      className="navi__grid--btn"
                      onClick={() => setCurrentQuestionIndex(index)}
                    >
                      {index + 1}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="navi__grid__submit__btn"
              onClick={onSubmitAssessment}
            >
              Submit Assessment
            </button>
          </section>
        </div>

        {/* active questions and it's options section */}

        <section className="questions__section">
          <p className="questions__question">
            {currentQuestionIndex + 1}. {activeQuestion.questionText}
          </p>
          {renderOptionsView()}
          {currentQuestionIndex < questionsData.length - 1 && (
            <button
              type="button"
              className="next__question__btn"
              onClick={() =>
                setCurrentQuestionIndex((prevState) => prevState + 1)
              }
            >
              Next Question
            </button>
          )}
        </section>
      </div>
    );
  };

  // * failure view

  const renderFailureView = () => (
    <div className="failure__view__container">
      <img
        src={FailureViewImg}
        alt="failure view"
        className="failure__view__img"
      />
      <h1 className="failure__view__heading">Oops! Something went wrong</h1>
      <p className="failure__view__description">We are having some trouble</p>
      <button
        type="button"
        className="failure__view__retry__btn"
        onClick={() => {
          fetchAssessmentData();
        }}
      >
        Retry
      </button>
    </div>
  );

  // * loading view

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#263868" height={50} width={50} />
    </div>
  );

  // * main view

  const renderMainView = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderSuccessView();

      case apiStatusConstants.failure:
        return renderFailureView();

      // case apiStatusConstants.loading:
      //   return renderLoadingView();

      default:
        return null;
    }
  };

  return (
    <main>
      <Header />
      {renderMainView()}
    </main>
  );
};

export default Assessment;
