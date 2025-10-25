

import React from 'react';
import Swal from 'sweetalert2';

const StudentList = ({ students, pagination, onEdit, onDelete, onPageChange, currentPage, onAddNew }) => {

  const handleDelete = (student) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "If you delete this Member then this action cannot be undone!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(student.student_id);
      }
    });
  };


  const handleFirstPage = () => onPageChange(1);
  const handleLastPage = () => onPageChange(pagination.totalPages);
  const handlePreviousPage = () => onPageChange(currentPage - 1);
  const handleNextPage = () => onPageChange(currentPage + 1);

  return (
    <div className="card">
      <div className="card-header bg-light d-flex justify-content-between align-items-center">

        <h5 className="mb-0">All Students</h5>

        <div>
          <span className="badge bg-primary me-2">Total: {pagination?.totalStudents || 0}</span>
          <button className="btn btn-success btn-sm" onClick={onAddNew} >  Add New  </button>

        </div>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-striped table-bordered mb-0">

            <thead className="">
              <tr>
                <th width="5%">Sr. No.</th>
                <th width="25%">Student Name</th>
                <th width="30%">Student Email</th>
                <th width="10%">Age </th>
                <th width="20%">Mark</th>
                <th width="10%">Action</th>
              </tr>
            </thead>
            <tbody>

              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={student.student_id}>
                    <td>{(currentPage - 1) * 5 + index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.age}</td>
                    <td>{student.mark || '-'}</td>

                    <td>
                      <button className="btn btn-outline-success btn-sm me-1"  onClick={() => onEdit(student)} title="Edit" > ✏️  </button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(student)} title="Delete" > 🗑️  </button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No students found. <button className="btn btn-link p-0" onClick={onAddNew}>Add a new member</button> to get started.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>



        {/* Pagination */}
        {pagination && pagination.totalStudents > 0 && (
          <div className="d-flex justify-content-between align-items-center p-3 border-top">
            <div>
              Showing {((currentPage - 1) * 5) + 1} to {Math.min(currentPage * 5, pagination.totalStudents)} of {pagination.totalStudents} entries
            </div>
            
            {/* Pagination Controls */}
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={handleFirstPage} disabled={currentPage === 1}>
                    First
                  </button>
                </li>
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={handlePreviousPage} disabled={currentPage === 1}>
                    Previous
                  </button>
                </li>
                <li className={`page-item ${currentPage === pagination.totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={handleNextPage} disabled={currentPage === pagination.totalPages}>
                    Next
                  </button>
                </li>
                <li className={`page-item ${currentPage === pagination.totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={handleLastPage} disabled={currentPage === pagination.totalPages}>
                    Last
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}




      </div>
    </div>
  );
};

export default StudentList;