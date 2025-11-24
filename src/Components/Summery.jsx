import React from "react";
import { useSelector } from "react-redux";

const Summary = () => {
  const { totalBudget, expenses } = useSelector((state) => state.budget);
  const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);
  const balance = totalBudget - totalExpenses;

  return (
    <div className="d-flex justify-content-between mb-3">
      <div className="card p-2 text-center flex-fill mx-1 bg-light">
        <h6>Total Budget: ₹{totalBudget.toFixed(2)}</h6>
      </div>
      <div className="card p-2 text-center flex-fill mx-1 bg-light">
        <h6>Total Expenses: ₹{totalExpenses.toFixed(2)}</h6>
      </div>
      <div className="card p-2 text-center flex-fill mx-1 bg-light">
        <h6>Budget Left: ₹{balance.toFixed(2)}</h6>
      </div>
    </div>
  );
};

export default Summary;
