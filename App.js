import React, { useState } from "react";
import Button from './components/Button';

// Importing app.css is css file to add styling
import "./App.css";

const App = () => {
  //  Counter is a state initialized to 0
  const [counter, setCounter] = useState(0);

  // Function is called everytime increment button is clicked
  const incrementCounter1 = () => {
    // Counter state is incremented by 1
    setCounter(counter + 1);
  };

  // Function is called everytime decrement button is clicked
  const decrementCounter2 = () => {
    // Counter state is decremented by 1
    setCounter(counter - 1);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "5rem",
        width: "100%",
        height: "100%",
        marginTop: "2rem"
      }}
    >
      <h4>Counter App</h4>
      
      <h5>{counter}</h5>
      
      <div className="buttons">
        <Button
          btnText="Increment"
          className="inc_btn"
          onClick={incrementCounter1}
        />
        <Button
          btnText="Decrement"
          className="dec_btn"
          onClick={decrementCounter2}
        />
      </div>
    </div>
  );
};

export default App;