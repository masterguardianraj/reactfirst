import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import useCounter from '../hooks/useCount';
import { CountNum } from '../redux/counter/CounterReducer';


const Team = () => {
  const { count } = useCounter()

  const countData = useSelector((state) => state.countReducer.countNum)
  return (
    <div>
      <h1>Redux Counter</h1>
      <h2>{countData}</h2>
    </div>

  );
}

export default Team