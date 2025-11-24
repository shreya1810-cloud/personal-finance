import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addIncome } from "../features/budgetSlice";

const Addbudget = () => {
  const [amount, setAmount] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;
    dispatch(addIncome(amount));
    setAmount("");
  };

  return (
    <div className="card p-3 mb-3 shadow-sm">
      <h5>Add Budget</h5>
      <form onSubmit={handleSubmit}>
        <label>Budget:</label>
        <input
          type="number"
          className="form-control mb-2"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="btn btn-primary w-100">Add Budget</button>
      </form>
    </div>
  );
};

export default Addbudget;
