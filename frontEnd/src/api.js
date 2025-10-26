import axios from 'axios';

export const employeeApi = axios.create({
    baseURL: 'http://localhost:8081/api/employees'
});

export const taskApi = axios.create({
    baseURL: 'http://localhost:8082/api/tasks'
});
