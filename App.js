import React, {useState, useEffect} from "react";
import axios from 'axios';
import './App.css';

function App() {
  const [expenses, setExpense] = useState([]);
  const [form, setForm] = useState({
    category: "",
    description: "",
    amount: "",
    date: "",
  });

  const [editingId, setEditingId] = useState(null);

  //Fetech expenses
  const fetchExpense = async() => {
    try{
      const res = await axios.get("http://localhost:4000/api/expenses");
      setExpense(res.data);
    }
    catch(error){
      console.error("Error fetching Expense:", error);
    }
  };

  useEffect(() =>{
    fetchExpense();
  }, []);

  //Handle input
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  //Add or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      if(editingId){
        await axios.put(`http://localhost:4000/api/expenses/${editingId}`, form);
        setEditingId(null);
      }
      else{
        await axios.post("http://localhost:4000/api/expenses", form);
      }
      setForm({
        category: "",
        description: "",
        amount: "",
        date: "",
      });
      fetchExpense();
    }
    catch(error){
      console.error("Error saving Expense", error);
    }
  };

  //Delete
  const handleDelete = async (id) =>{
    try{
      await axios.delete(`http://localhost:4000/api/expenses/${id}`);
      fetchExpense();
    }
    catch (error){
      console.error("Error deleting expense:", error);
    }
  };

  //Edit
  const handleEdit = (expense) =>{
    setForm(expense);
    setEditingId(expense.id);
  };

  return (
    <div className="App">
      <h1>Expense Management Application</h1>
      <form onSubmit={handleSubmit}>
        <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
        />
        <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
        />
        <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
        />
        <input
        type="date"
        name="date"
        placeholder="Date"
        value={form.date}
        onChange={handleChange}
        required
        />

        <button type="submit">{editingId ? "Update Expense" : "Add Expense"}</button>
      </form>

      <h2>Expense List</h2>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {
            expenses.map((expense)=>(
              <tr key={expense.id}>
                <td>{expense.id}</td>
                <td>{expense.category}</td>
                <td>{expense.description}</td>
                <td>{expense.amount}</td>
                <td>{expense.date}</td>
                <td>
                  <button onClick={() => handleEdit(expense)} >Edit</button>
                  <button onClick={() => handleDelete(expense.id)} >Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default App;
