import { createSlice } from "@reduxjs/toolkit";


const loadState = () => {
  try {
    const savedState = localStorage.getItem("budgetData");
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error("Error loading state:", error);
  }
  return {
    incomes: [],
    expenses: [],
  };
};

const saveState = (state) => {
  try {
    localStorage.setItem("budgetData", JSON.stringify(state));
  } catch (error) {
    console.error("Error saving state:", error);
  }
};

const initialState = loadState();

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    addIncome: (state, action) => {
      state.incomes.push(Number(action.payload));
      saveState(state);
    },
    addExpense: (state, action) => {
      state.expenses.push(action.payload);
      saveState(state);
    },
    removeExpense: (state, action) => {
      state.expenses = state.expenses.filter((_, i) => i !== action.payload);
      saveState(state);
    },
    resetAll: (state) => {
      state.incomes = [];
      state.expenses = [];
      saveState(state);
    },
  },
});

export const { addIncome, addExpense, removeExpense, resetAll } = budgetSlice.actions;
export default budgetSlice.reducer;
