
import React, { useState, useEffect } from 'react';


const StudentForm = ({ student, onSave, onCancel }) => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    mark: ''
  })

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        age: student.age || '',
        mark: student.mark || ''
      })
    } 
    else {
      setFormData({ name: '', email: '', age: '', mark: '' })
    }

  }, [student])


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }



  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  };



  return (
    <form onSubmit={handleSubmit}>
      <div className="row">

        <div className="col-md-6">
          <div className="mb-3">

            <label className="form-label">Student Name </label>

            <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange}  placeholder="Enter Student Name" required />
          </div>
        </div>
        <div className="col-md-6">

          <div className="mb-3">
            <label className="form-label">Student Email </label>
            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} placeholder="Enter Student Email" required />
          </div>

        </div>
      </div>
      <div className="row">

        <div className="col-md-6">
          <div className="mb-3">

            <label className="form-label">Student Age </label>
            <input type="number" className="form-control"  name="age" value={formData.age} onChange={handleChange} placeholder="Enter Age"  min="1" max="150" required  /> 
          </div>
        </div>

        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Student mark</label>
            <input type="number" className="form-control" name="mark" value={formData.mark} onChange={handleChange} placeholder="Enter student mark"  />
          </div>

        </div>
      </div>


      <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-end gap-2">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={onCancel}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-outline-success">
                  {student ? 'Update Student' : 'Add Student'}
                </button>
              </div>
            </div>

          </div>
    </form>


  )
}

export default StudentForm;