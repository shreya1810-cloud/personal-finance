import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addExpense, resetAll } from "../features/budgetSlice";

const Addexpense = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    dispatch(addExpense({ title, amount: Number(amount) }));
    setTitle("");
    setAmount("");
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5>Add Expense</h5>
      <form onSubmit={handleSubmit}>
        <label>Expense Title:</label>
        <input
          type="text"
          className="form-control mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Amount:</label>
        <input
          type="number"
          className="form-control mb-2"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="btn btn-primary w-100 mb-2">Add Expense</button>
      </form>
      <button className="btn btn-danger w-100" onClick={() => dispatch(resetAll())}>
        Reset All
      </button>
    </div>
  );
};

export default Addexpense;
