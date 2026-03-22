import React, {useEffect,useState} from "react";

import { getAllEmployees,createEmployee } from "../services/EmployeeService";

const EmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);
    const [name, setName] = useState("");
    const [salary, setSalary] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        getAllEmployees().then((response) => {
            setEmployees(response.data);
        });
    }, []);

    const saveEmployee = (e) => {
        e.preventDefault();

        const employee = { name, salary, email }; // ✅ FIXED

        createEmployee(employee).then(() => {
            window.location.reload();
        });
    };

    return (   // ✅ IMPORTANT
        <div>
            <h2>Employee List</h2>

            <form>
                <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
                <input placeholder="Salary" onChange={(e) => setSalary(e.target.value)} />
                <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

                <button onClick={saveEmployee}>Save</button>
            </form>

            <ul>
                {employees.map(emp => (
                    <li key={emp.id}>
                        {emp.name} - {emp.salary} - {emp.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EmployeeComponent;