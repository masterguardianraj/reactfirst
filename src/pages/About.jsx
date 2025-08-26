import React from 'react';
import { useState } from "react";

const About = () => {
  const [count, setCount] = useState(10);
  return (
<div>
<h1>Counter Page</h1>
<p>Count: {count}</p>
<div>
<button
onClick={() => setCount(count - 1)}
class="btn1"
>
- Decrement
</button>
<button
onClick={() => setCount(count + 1)}
class="btn2"
>
+ Increment
</button>
</div>
</div>

);
}

export default About