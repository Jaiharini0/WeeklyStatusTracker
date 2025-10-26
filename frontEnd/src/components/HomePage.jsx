import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeApi } from '../api';

function HomePage() {
    const [employees, setEmployees] = useState([]);
    const [selected, setSelected] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        employeeApi.get('/')
            .then(res => setEmployees(res.data))
            .catch(err => console.error(err));
    }, []);

    const handleSelect = () => {
        if(selected) navigate(`/profile/${selected}`);
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Employee Weekly Status Tracker</h1>
            <select onChange={e => setSelected(e.target.value)} value={selected}>
                <option value="">Select Employee</option>
                {employees.map(emp => (
                    <option key={emp.empId} value={emp.empId}>{emp.name}</option>
                ))}
            </select>
            <button onClick={handleSelect} disabled={!selected}>Go</button>
            <button onClick={() => navigate('/register')}>Register New Employee</button>
        </div>
    );
}

export default HomePage;
