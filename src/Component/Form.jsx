import React, {useState} from 'react'

function Form(props) {
    const[title,setTitle]=useState("")
    const[Amount,setAmount]=useState(0)
    function handleTitleChange(e){
        setTitle(e.target.value)
    }
    function handleAmountChange(e){
        setAmount(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault();
        props.addExpense(title,Amount);
        setTitle("")
        setAmount("")
    }
  return (
    <div className='expense-form'>
        <h1>Add Income/Expense</h1>
        <form onSubmit={handleSubmit}>
            <div className='form-group'>
                <label className='form-label'>Title</label>
                <input 
                className='form-input'
                type="text"
                value={title}
                onChange={handleTitleChange}
                
                />
                <label className='form-label'>Amount</label>
                <input 
                className='form-input'
                type="number"
                value={Amount}
                onChange={handleAmountChange}
                
                />
            </div>
           <button type='submit'>Add Amount</button> 
        </form>
    </div>
  )
}

export default Form