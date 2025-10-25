

import React, { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'

import { studentAPI } from './services/api'

// import Swal from 'sweetalert';
import Swal from 'sweetalert2';


function App() {

  const [students, setStudents] = useState([])
  const [pagination, setPagination] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [editingStudent, setEditingStudent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)


  useEffect(() => {
    loadStudents()
  }, [currentPage])


  const loadStudents = async () => {
    try {
        setLoading(true);
        const response = await studentAPI.getAllStudents(currentPage, 5)
        setStudents(response.data.data)
        setPagination(response.data.pagination)
    } catch (error) {
      showError('Failed to load students. Make sure backend server is running.')
    } finally {
      setLoading(false)
    }
  };


  const showSuccess = (message) => {
    Swal.fire('Success!', message, 'success')
  }


  const showError = (message) => {
    Swal.fire('Error!', message, 'error')
  }

  const handleCreateStudent = async (studentData) => {
    try {

      await studentAPI.createStudent(studentData)
      showSuccess('Student created successfully!')
      setShowForm(false)
      setCurrentPage(1)
      loadStudents()

    } catch (error) {
      showError(error.response?.data?.error || 'Failed to create student')
    }
  };




  const handleUpdateStudent = async (studentData) => {

    try {
      await studentAPI.updateStudent(editingStudent.student_id, studentData)
      showSuccess('Student updated successfully!')
      setEditingStudent(null)
      setShowForm(false)
      loadStudents()

    } catch (error) {
      showError(error.response?.data?.error || 'Failed to update student ')
    }


  }


  const handleDeleteStudent = async (studentId) => {
    try {
      await studentAPI.deleteStudent(studentId)
      showSuccess('Student deleted successfully!')
      loadStudents()

    } catch (error) {
      showError(error.response?.data?.error || 'Failed to delete Student')
    }
  }


  const handleEditStudent = (student) => {
    setEditingStudent(student)
    setShowForm(true)
  };


  const handleCancelEdit = () => {
    setEditingStudent(null)
    setShowForm(false)
  };



  const handlePageChange = (page) => {
    setCurrentPage(page)
  };

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      handleUpdateStudent(studentData)
    } else {
      handleCreateStudent(studentData)
    }
  };

  const handleAddNew = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="text-center mb-4 text-success ">Student Data</h1>
              

              {/* Student Form Modal/Popup */}
              {showForm && (
                <div className="modal-backdrop fade show"></div>
              )}
              {showForm && (
                <div className="modal fade show d-block" tabIndex="-1">
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">
                          {editingStudent ? 'Edit Member' : 'Add New Member'}
                        </h5>
                        <button 
                          type="button" 
                          className="btn-close" 
                          onClick={handleCancelEdit}
                        ></button>
                      </div>
                      <div className="modal-body">
                        <StudentForm
                          student={editingStudent}
                          onSave={handleSaveStudent}
                          onCancel={handleCancelEdit}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {loading ? (
                <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
              ) : (

                  <StudentList
                    students={students}
                    pagination={pagination}
                    onEdit={handleEditStudent}
                    onDelete={handleDeleteStudent}
                    onPageChange={handlePageChange}
                    currentPage={currentPage}
                    onAddNew={handleAddNew}

                />
              )}


          </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;