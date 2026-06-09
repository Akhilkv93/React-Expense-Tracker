import './Expense.css'
export default function Expense(props){
    console.log('hi',props.expense);
    
    return (
      
        <div className="expense">
            <table className='expense-table'>
                <thead>
                    <tr> 
                        <th>Expense Name</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {    
                    props.expense.map((item, index)=>{
                        
                        
                        return( <tr key={index}>
                            <td>{item.expenseName}</td>
                            <td>{item.expenseAmount}</td>
                            <td>{item.expenseCategory}</td>
                            <td>{item.expenseDate}</td>
                            <td>
                                <button>edit</button>
                                <button>delete</button>
                            </td>
                        </tr>
                        )
                    })
                    }
                </tbody>
            </table>
            <span>
<select 
    onChange={(e)=>{props.filterFn(e.target.value)}} name="category" id="category" value='category'>
                    <option value="all">all</option>
                    <option value="food">food</option>
                    <option value="grocery">grocery</option>
                    <option value="shopping">shopping</option>
                </select>
            </span>
        </div>
    )
}