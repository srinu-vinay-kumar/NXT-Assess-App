import { Switch, Route } from "react-router-dom";

import Login from "./components/Login";
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Assessment from "./components/Assessment";
import Results from "./components/Results";
import AssessmentContext from "./context/AssessmentContext";
import { useState } from "react";
import NotFound from "./components/NotFound";

const App = () => {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(600);
  return (
    <AssessmentContext.Provider value={{ score, setScore, time, setTime }}>
      <Switch>
        <Route exact path="/login" component={Login} />
        <ProtectedRoute exact path="/" component={Home} />
        <ProtectedRoute exact path="/assessment" component={Assessment} />
        <ProtectedRoute exact path="/results" component={Results} />
        <Route component={NotFound} />
      </Switch>
    </AssessmentContext.Provider>
  );
};

export default App;
