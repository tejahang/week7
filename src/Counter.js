import React from "react";
import "./App.css";
import { useState } from "react";

function Hook_ControlledButtonState() {
  const [count, setCount] = useState(0);

  const ClickHandle = () => {
    setCount(count + 1);
  };

  return (
    <form className="App-header">
      <h1>Click Counts are {count}</h1>
      <butto type="button" onClick={ClickHandle}>
        Click me {count}
      </butto>
    </form>
  );
}

export default Hook_ControlledButtonState;
