import { useState } from 'react'
import './App.css'
import Expense from './components/expense'

function App() {
  const [expense, setExpense] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  
  
  const [filterCategory, setFilterCategory] = useState('all')


  const displayedExpenses = filterCategory === 'all' 
    ? expense 
    : expense.filter((item) => item.expenseCategory === filterCategory) 

  return (
    <>
      <h2>Expense Tracker</h2>
      
      <input 
        onChange={(e) => { setTitle(e.target.value) }} 
        value={title} 
        type="text" 
        placeholder='Expense Name' 
        className='expenseName'
      />
      
      <input 
        onChange={(e) => { setAmount(e.target.value) }} 
        value={amount} 
        type="number"  
        className='amount' 
        placeholder='amount'
      />
      
      <select 
        onChange={(e) => { setCategory(e.target.value) }} 
        value={category} 
        name="category"
      >
        <option value="" disabled>select category</option>
        <option value="food">Food</option>
        <option value="grocery">grocery</option>
        <option value="shopping">shopping</option>
      </select>
      
      <input 
        onChange={(e) => { setDate(e.target.value) }} 
        value={date} 
        type="date" 
        className='date'
      />
      
      <input 
        onClick={() => {
          setExpense([...expense, {
            expenseName: title,
            expenseAmount: amount,
            expenseCategory: category, 
            expenseDate: date
          }])
          
          setTitle('')
          setAmount('')
          setCategory('')
          setDate('')
        }} 
        type="button" 
        value='Add Expense' 
        className='submit'
      />
      <Expense expense={displayedExpenses} filterFn={setFilterCategory}/>
    </>
  )
}

export default App