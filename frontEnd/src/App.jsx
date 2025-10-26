import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import RegisterEmployee from './components/RegisterEmployee';
import EmployeeProfile from './components/EmployeeProfile';
import WeeklyTasks from './components/WeeklyTasks';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterEmployee />} />
        <Route path="/profile/:empId" element={<EmployeeProfile />} />
        <Route path="/tasks/:empId" element={<WeeklyTasks />} />
      </Routes>
    </Router>
  );
}

export default App;
