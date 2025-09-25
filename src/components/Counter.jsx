import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {decrement, increment ,incrementByAmount,reset} from '../redux/counterSlice'


const Counter = () => {
const [amount,setAmount]=useState(0)
const dispatch= useDispatch()
const {count} =useSelector(state=> state.counterReducer)

const handleIncrementAmount=()=>{
  if(amount){
    //dispatch action
    dispatch(incrementByAmount(+amount))
  }else{
    alert ("please enter a valid amount....")
  }
}
  return (
    <div className='text-center border  p-5'>
        <h1 className='mb-5 ' style={{fontSize:"70px"}}>{count}</h1>
        <div>
            <button onClick={()=>dispatch(decrement())} className='btn btn-warning me-2 '>Decrement</button>
            <button onClick={()=> dispatch(reset())} className='btn btn-danger me-2'>Reset</button>
            <button onClick={()=>dispatch(increment())} className='btn btn-success me-2'>Increment</button>
            
        </div>
        <div className='d-flex justify-content-between align-items-center mt-5'>
            <input onChange={e=> setAmount(e.target.value)} className='me-2 form-control' type="text" placeholder='Enter an amount to be incremented...'/>
            <button onClick={handleIncrementAmount} className='btn btn-primary me-2'> Increment by amount</button>
        </div>
    </div>
  )
}

export default Counter