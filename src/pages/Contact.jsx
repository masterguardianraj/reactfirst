import React from 'react';

const Contact = () => {
  const items = ["Rajdeep", "Rahul", "Ritesh", "Priankar", "Amit", "Sir"];

  return (
    <div className="main-container">
      {items.map((item, index) => (
        <div key={index} className={`flexbox-container box${index + 1}`}>
          <div className="box">{item}</div>
        </div>
      ))}
    </div>
  );
}

export default Contact