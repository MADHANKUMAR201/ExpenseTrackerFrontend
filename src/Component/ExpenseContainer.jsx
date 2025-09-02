import React, { useState, useEffect } from 'react';
import Form from './Form';
import History from './History';
import BalanceContainer from './BalanceContainer';

function ExpenseContainer() {
  const [expense, setExpense] = useState([]);

  // ✅ Fetch all expenses from DB
  async function getExpenses() {
    try {
      const response = await fetch("http://localhost:3333");
      const data = await response.json();
      setExpense(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  }

  // ✅ Run once when component mounts
  useEffect(() => {
    getExpenses();
  }, []);

  // ✅ Add expense
  async function addExpense(title, amount, type) {
    try {
      const response = await fetch("http://localhost:3333/student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount, type }),
      });

      const result = await response.json();
      console.log("Api Response:", result);

      // Refresh after adding
      getExpenses();
    } catch (error) {
      console.log("Error saving expense:", error);
    }
  }

  // ✅ Delete expense
  async function deleteExpense(id) {
    try {
      await fetch(`http://localhost:3333/del/${id}`, {
        method: "DELETE",
      });
      getExpenses();
    } catch (error) {
      console.log("Error deleting expense:", error);
    }
  }

  return (
    <div className="expense-container">
      <BalanceContainer expense={expense} />
      <Form addExpense={addExpense} />
      <History expense={expense} deleteExpense={deleteExpense} />
    </div>
  );
}

export default ExpenseContainer;
