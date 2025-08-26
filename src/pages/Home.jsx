import React from 'react'
import useCounter from '../hooks/useCount'

const Home = () => {
  const {count,increment,decrement,reset}=useCounter(0);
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