import { createContext } from "react";

const AssessmentContext = createContext({
  finalScore: 0,
  timeTaken: "00:00:00",
  setFinalResult: () => {},
});

export default AssessmentContext;
