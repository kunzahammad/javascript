type Props = {
  name: string;
  setName: (value: string) => void;
  age: string;
  setAge: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
};

function StudentForm({ name, setName, age, setAge, address, setAddress, gender, setGender, handleSubmit }: Props) {
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name: </label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div>
        <label>Age: </label>
        <input value={age} onChange={(e) => setAge(e.target.value)} />
      </div>

      <div>
        <label>Address: </label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>

      <div>
        <label>Gender: </label>
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">Select...</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default StudentForm;

