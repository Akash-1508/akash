import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Front = lazy(() => import("./Components/Layouts/Front/index"));
const Home = lazy(() => import("./Pages/Home/Home"));

const App = () => {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route element={<Front />} path="/">
            <Route path=":section?" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
