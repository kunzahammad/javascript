
import { useState } from "react";
import StudentForm from './components/StudentForm';
import './App.css'

function App() {
  // states in parent
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");

  // submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Student Info:\nName: ${name}\nAge: ${age}\nAddress: ${address}\nGender: ${gender}`);
  };

  return (
    <div>
      <h1>Student Form</h1>
      <StudentForm
        name={name}
        setName={setName}
        age={age}
        setAge={setAge}
        address={address}
        setAddress={setAddress}
        gender={gender}
        setGender={setGender}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;

