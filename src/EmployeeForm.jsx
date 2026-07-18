import { useState } from 'react';

const EmployeeForm = ({addEmp}) =>{   // addEmp used for send to App.jsx
const [emp, setEmp]=useState({id:'', name:'', role:'', salary:''})

const handleChange=(e)=>{
    const {name,value}=e.target;
    setEmp({...emp, [name]:value})
}

const handleSubmit=(e)=>{
    e.preventDefault();  //these used for cant refresh the page when form submit
    
    console.log("Add: ",emp);   //  in emp all data send in addEmp function
    addEmp(emp);       // addEmp fuction used for send data to App.jsx
    setEmp({id:'', name:'', role:'', salary:''})
}
    return (
        <div>  
            <h1>Add Employee Form...</h1>      
            <form onSubmit={handleSubmit}>
                id: <input type="text" name="id" value={emp.id} onChange={handleChange}/><br/><br/>
                name: <input type="text" name="name" value={emp.name} onChange={handleChange}/><br/><br/>
                role: <input type="text" name="role" value={emp.role} onChange={handleChange}/><br/><br/>
                salary: <input type="text" name="salary" value={emp.salary} onChange={handleChange}/><br/><br/>

                <button type="submit">Add employee</button>

            </form>

        </div>
    )
}
export default EmployeeForm;




























