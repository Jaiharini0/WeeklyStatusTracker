import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { taskApi } from '../api';
import dayjs from 'dayjs';

function WeeklyTasks() {
    const { empId } = useParams();
    const [tasks, setTasks] = useState([]);
    const [form, setForm] = useState({
        status: '',
        details: '',
        remarks: '',
        impediments: '',
        startDate: '',
        endDate: '',
        week: ''
    });

    // Calculate current week (Thursday-Wednesday)
    const getCurrentWeek = () => {
        const today = dayjs();
        const day = today.day(); // 0=Sunday, 1=Monday ... 6=Saturday
        let thursday = today.subtract((day+4)%7, 'day'); // find last Thursday
        return thursday.format('YYYY-[W]WW');
    };

    const [week, setWeek] = useState(getCurrentWeek());

    const fetchTasks = () => {
        taskApi.get(`/${empId}/${week}`)
            .then(res => setTasks(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchTasks();
    }, [empId, week]);

    const handleChange = e => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        taskApi.post({ ...form, empId, week })
            .then(() => {
                setForm({ status:'', details:'', remarks:'', impediments:'', startDate:'', endDate:'', week:'' });
                fetchTasks();
            })
            .catch(err => console.error(err));
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Weekly Tasks - {week}</h2>
            <select value={week} onChange={e => setWeek(e.target.value)}>
                <option value={getCurrentWeek()}>Current Week</option>
            </select>
            <ul>
                {tasks.map(t => (
                    <li key={t.id}>{t.details} - {t.status}</li>
                ))}
            </ul>
            <h3>Add Task</h3>
            <form onSubmit={handleSubmit}>
                <input name="status" placeholder="Status" value={form.status} onChange={handleChange} required />
                <input name="details" placeholder="Details" value={form.details} onChange={handleChange} required />
                <input name="remarks" placeholder="Remarks" value={form.remarks} onChange={handleChange} />
                <input name="impediments" placeholder="Impediments" value={form.impediments} onChange={handleChange} />
                <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
                <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
                <button type="submit">Add Task</button>
            </form>
        </div>
    );
}

export default WeeklyTasks;
