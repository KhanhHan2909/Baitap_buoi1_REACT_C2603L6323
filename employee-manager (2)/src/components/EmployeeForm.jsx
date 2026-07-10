import {useState} from "react";

export function EmployeeForm({ onAddEmployee }) {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() !== '') {
        onAddEmployee(name);
        setName('');
        }
    };
    
    return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Nhập tên nhân viên..." 
      />
      <button type="submit">Submit</button>
    </form>
  );
}