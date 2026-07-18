import ShowData from './ShowData';
import { useState } from 'react';
import './App.jsx';
import EmployeeForm from './EmployeeForm';
import './App.css';


const App =()=>{

  const [allEmployee, setAllEmployee]=useState([])
  
  const recieveEmp=(emp)=>{
    console.log("emp in app ",emp)
    setAllEmployee([...allEmployee, emp])
  }
 
return(
  <center>
<div>
<h1>Welcome to Props Assignment</h1>
<ShowData allEmp={allEmployee}/> <br/><br/>
<EmployeeForm addEmp={recieveEmp}/>
</div>
</center>

)
}
export default App;