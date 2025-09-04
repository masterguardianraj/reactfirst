import React, { useEffect } from 'react'
import useCounter from '../hooks/useCount'
import { useDispatch, useSelector } from "react-redux";
import { CountNum } from '../redux/counter/CounterReducer';

const Home = () => {
  const dispatch = useDispatch();
  const {count,increment,decrement,reset}=useCounter(0);

  useEffect(() => {
    dispatch(CountNum(count))
    console.log(count, "__first")
  }, [count])

  return (  
    <div>
      <h1>Custom Hook Example</h1>
      <p>Count: {count}</p>
      <div>
        <button
          onClick={increment}
        >
          + Increment
        </button>
        <button
          onClick={decrement}
        >
          - Decrement
        </button>
        <button
          onClick={reset}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
  
    
}

export default Home