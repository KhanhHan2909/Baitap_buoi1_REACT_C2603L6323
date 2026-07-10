import './App.css';
import { useState } from 'react';
import { EmployeeForm } from './components/EmployeeForm.jsx';
import { EmployeeList } from './components/EmployeeList.jsx';

function App() {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (name) => {
    setEmployees([...employees, name]); 
  };

  return (
    <div>
      <h2>Ứng dụng Quản lý Nhân viên</h2>
      
      <EmployeeForm onAddEmployee={addEmployee} />

      <h4>Tổng số nhân viên: {employees.length}</h4>

      <EmployeeList list={employees} />
    </div>
  );
}

export default App;
