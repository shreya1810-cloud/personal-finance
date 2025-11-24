import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeExpense } from "../features/budgetSlice";

const BudgetList = () => {
  const { incomes, expenses } = useSelector((state) => state.budget);
  const dispatch = useDispatch();

  const totalBudget = incomes.reduce((sum, amt) => sum + amt, 0);
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = totalBudget - totalExpenses;

  return (
    <div className="card p-3 shadow-sm">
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

      <h6>Expense History:</h6>
      <table className="table">
        <thead>
          <tr>
            <th>Expense Name</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp, index) => (
            <tr key={index}>
              <td>{exp.title}</td>
              <td>₹{exp.amount.toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => dispatch(removeExpense(index))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {expenses.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center text-muted">
                No expenses added yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BudgetList;
