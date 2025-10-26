import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeApi } from '../api';

function RegisterEmployee() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        empId: '',
        name: '',
        email: '',
        designation: '',
        department: '',
        skills: []
    });

    const handleChange = e => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSkills = e => {
        setForm({ ...form, skills: e.target.value.split(',') });
    };

    const handleSubmit = e => {
        e.preventDefault();
        employeeApi.post('/', form)
            .then(res => navigate(`/profile/${res.data.empId}`))
            .catch(err => console.error(err));
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Register New Employee</h2>
            <form onSubmit={handleSubmit}>
                <input name="empId" placeholder="Employee ID" onChange={handleChange} required />
                <input name="name" placeholder="Name" onChange={handleChange} required />
                <input name="email" placeholder="Email" onChange={handleChange} required />
                <input name="designation" placeholder="Designation" onChange={handleChange} required />
                <input name="department" placeholder="Department" onChange={handleChange} required />
                <input name="skills" placeholder="Skills (comma separated)" onChange={handleSkills} />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default RegisterEmployee;
