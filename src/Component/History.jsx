import React, { useState } from "react";
import ExpenseItem from "./ExpenseItem";

function History(props) {
  const [filter, setFilter] = useState();

  // const filteredExpense = props.expense.filter((item) => {
  //   if (filter === "income") return item.amount > 0;
  //   if (filter === "expense") return item.amount < 0;
    
  // });

  return (
    <div className="history">
      <h1>History</h1>
      {/* <button className="i" onClick={() => setFilter("income")}>Income</button>
      <button className="i" onClick={() => setFilter("expense")}>Expense</button> */}

      {props.expense.map((item) => (
        <ExpenseItem
          key={item.id}
          expense={item}
          deleteExpense={props.deleteExpense}
        />
      ))}
    </div>
  );
}

export default History;