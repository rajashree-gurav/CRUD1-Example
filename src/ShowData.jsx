const ShowData= ({allEmp}) =>{    // allEmp used for send data to App.jsx
    return(
        <div>
        <h2>
            All Data is show here...
        </h2>

        <table border='2'>
            
            <thead>
                
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Salary</th>
                    
                </tr>
                
            </thead>
            

            <tbody>
                {
                allEmp.map((emp)=>    //allEmp array of employee and .map is loop though each element
                                     /* {emp.id} used for unique for each employee  */
               <tr key={emp.id}>     
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.role}</td>
                    <td>{emp.salary}</td>
                </tr>
                )}
                
            </tbody>
        </table>
        </div>
    )
}
export default ShowData;