import { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [filter, setFilter] = useState("All");

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // ✅ FIXED ADD FUNCTION
  const addExpense = () => {
    if (!amount || !date) {
      alert("Please fill amount and date");
      return;
    }

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      date,
      note,
    };

    setExpenses([newExpense, ...expenses]);

    setAmount("");
    setDate("");
    setNote("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  // FILTER
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  // CHART DATA
  const categoryData = Object.values(
    expenses.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  const COLORS = ["#3b82f6", "#6366f1", "#9333ea", "#f97316", "#ef4444"];

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-[#111827] p-6 rounded-xl shadow-xl">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Smart Expense Tracker
        </h1>

        {/* INPUTS */}
        <div className="space-y-3 mb-6">

          <input
            type="number"
            placeholder="Amount"
            className="w-full p-3 rounded bg-[#1f2937]"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            className="w-full p-3 rounded bg-[#1f2937]"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Others</option>
          </select>

          <input
            type="date"
            className="w-full p-3 rounded bg-[#1f2937]"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Note"
            className="w-full p-3 rounded bg-[#1f2937]"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button
            onClick={addExpense}
            className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700"
          >
            Add Expense
          </button>
        </div>

        {/* FILTER */}
        <div className="mb-4">
          <select
            className="w-full p-2 rounded bg-[#1f2937]"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Others</option>
          </select>
        </div>

        {/* TOTAL */}
        <div className="mb-2 text-right">
          <h2 className="text-xl font-bold text-blue-400">
            Total: ₹ {total}
          </h2>
        </div>

        {/* EXTRA (professional touch) */}
        <div className="mb-4 text-sm text-gray-400 text-right">
          Total Entries: {expenses.length}
        </div>

        {/* LIST */}
        <div className="space-y-3 mb-6">
          {filteredExpenses.map((e) => (
            <div
              key={e.id}
              className="bg-[#1f2937] p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">₹ {e.amount}</p>
                <p className="text-sm text-gray-400">
                  {e.category} • {e.date}
                </p>
                <p className="text-sm">{e.note}</p>
              </div>

              <button
                onClick={() => deleteExpense(e.id)}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* CHART */}
        {categoryData.length > 0 && (
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;