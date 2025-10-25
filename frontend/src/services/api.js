

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';


const api = axios.create({
  baseURL: API_BASE_URL,
});


export const studentAPI = {

  getAllStudents: (page = 1, limit = 5) =>  
    api.get(`/students?page=${page}&limit=${limit}`),
  
  getStudentById: (id) => 
    api.get(`/students/${id}`),
  
  createStudent: (studentData) => 
    api.post('/students/add', studentData),
  
  updateStudent: (id, studentData) => 
    api.put(`/students/${id}`, studentData),
  
  deleteStudent: (id) => 
    api.delete(`/students/${id}`)





};