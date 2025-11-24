import React from "react";
import Addbudget from "./Components/Addbudget";
import Addexpense from "./Components/Addexpense";
import BudgetList from "./Components/BudgetList";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold">Personal Finance Tracker</h2>
      <div className="row">
        <div className="col-md-4">
          <Addbudget />
          <Addexpense />
        </div>
        <div className="col-md-8">
          <BudgetList />
        </div>
      </div>
    </div>
  );
}

export default App;
