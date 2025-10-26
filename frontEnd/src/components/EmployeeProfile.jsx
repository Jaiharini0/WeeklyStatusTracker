import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { employeeApi } from '../api';

function EmployeeProfile() {
    const { empId } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        employeeApi.get(`/${empId}`)
            .then(res => setEmployee(res.data))
            .catch(err => console.error(err));
    }, [empId]);

    const handleChange = e => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
    };

    const handleSkills = e => {
        setEmployee({ ...employee, skills: e.target.value.split(',') });
    };

    const handleSave = () => {
        employeeApi.put(`/${empId}`, employee)
            .then(() => setEditing(false))
            .catch(err => console.error(err));
    };

    if(!employee) return <div>Loading...</div>;

    return (
        <div style={{ padding: 20 }}>
            <h2>Employee Profile</h2>
            {editing ? (
                <>
                    <input name="name" value={employee.name} onChange={handleChange} />
                    <input name="email" value={employee.email} onChange={handleChange} />
                    <input name="designation" value={employee.designation} onChange={handleChange} />
                    <input name="department" value={employee.department} onChange={handleChange} />
                    <input name="skills" value={employee.skills.join(',')} onChange={handleSkills} />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEditing(false)}>Cancel</button>
                </>
            ) : (
                <>
                    <p>Name: {employee.name}</p>
                    <p>Email: {employee.email}</p>
                    <p>Designation: {employee.designation}</p>
                    <p>Department: {employee.department}</p>
                    <p>Skills: {employee.skills.join(', ')}</p>
                    <button onClick={() => setEditing(true)}>Edit</button>
                    <button onClick={() => navigate(`/tasks/${employee.empId}`)}>Weekly Tasks</button>
                </>
            )}
        </div>
    );
}

export default EmployeeProfile;
