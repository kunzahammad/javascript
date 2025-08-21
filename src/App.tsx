import ListGroup from "./components/ListGroup";
import Counter from "./components/Counter";
import Message from "./components/Message";
import Button from "./components/Button";
import { useState } from "react";

function App() {
  const[alertVisible,setAlertVisibility]=useState(false)
  const handleClick = () => alert("Button clicked from App!");

  return (
    <div>
      <h1>React Concepts</h1>
      <ListGroup/>
      <Counter />
      <Message text="Hello from Props!" />
      {alertVisible &&  <p>My alert</p>}
      <Button color="primary" onClick={handleClick}>
        My Custom Button
      </Button>
      <h2>4. Another Button Example</h2>
      <Button color="secondary" onClick={() => setAlertVisibility(true)}>
        Secondary Button
      </Button>
    </div>
  );
}

export default App;

