//src is the main folder where all your React code lives.
// App.jsx is the main Component, and Navbar, EmployeeTable etc are subcomponents
import './App.css'
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from './pages/SignUpPage';
// return in a single block using <></>
//import the required hooks
import { useEffect,useState } from 'react';
//import the required api functions
import { fetchEmployees } from './api';
//import the component to list employees

import EmployeeTable from './components/EmployeeTable';
function App() {
  //create useState hooks for setting employee list and loading event and error event
  const[data, setEmployees]=useState([]);
  const[loading, setLoading]=useState(false);
  const[error, setError]=useState(null);
  //create an async loader to call fetchEmployees api helper and handle its state
  //using the useEffect hook, call an async function to load employees
  useEffect(()=>{
    loadEmployees();
  },[]);

  //define the loadEmployees() async function 
  const loadEmployees=async()=>{
    try{
      setLoading(true); //initial loading state to true
      setError(null); //initial error state to null
      //call the fetchEmployees() function asynchronously
      //it calls fetchEmployees() from api
      const data=await fetchEmployees();
      //save the data to employees list using setEmployees
      setEmployees(Array.isArray(data)? data:[]) //if it is a valid array then save it or else save a blank list[]
    } catch(err){
      //if any error, set the error value using setError()
      setError("Failed to load employees")
    } finally{
      setLoading(false);
    }
  }
  const handleDelete = (employeeToDelete) => {
  const confirmDelete = window.confirm(`Are you sure you want to delete ${employeeToDelete.EmployeeName}?`);
  if (confirmDelete) {
    // Filter out the employee from the data
    setEmployees((prevEmployees) =>
      prevEmployees.filter((emp) => emp.EmployeeID !== employeeToDelete.EmployeeID)
    );
  }
};
  return (
    <>
      <Navbar></Navbar>
      <Routes>
        {/* Default route shows employees */}
        <Route path="/" element={<EmployeesPage />} />
        {/* Departments route */}
        <Route path="/departments" element={<DepartmentsPage />} />
        {/* Login & Signup routes (these were missing) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Routes>
      {/* <div className="container my-5">
        <h1>Employees</h1> */}
        {/* we need to pass data, oneEdit, and onDelete */}
        {/* {loading && <div className="alert alert-info">Loading...</div>}
        {error && <div className="alert alert-danger">{String(error)}</div>}    
        <EmployeeTable data={data}
          onEdit={(emp) => alert("Edit clicked for " + emp.EmployeeName)}
          onDelete={handleDelete} />
      </div> */}
    </>
  )
}
//we can give this here, or give it with the function too, i.e export default function App(){return .... etc}
export default App


