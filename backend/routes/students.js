
const express = require('express')
const router = express.Router()
// const pool = require('./db');
const pool = require('../db')


// gwt all students with pagination
router.get('/', async (req, res) => {

  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit

    // Get total count
    const countResult = await pool.query('SELECT COUNT(*) FROM students')
    const totalCount = parseInt(countResult.rows[0].count)


    // Get paginated students
    const studentsResult = await pool.query(
      'SELECT * FROM students ORDER BY student_id DESC LIMIT $1 OFFSET $2',
      [limit, offset]

    )

    res.json({
      success: true,
      data: studentsResult.rows,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        totalStudents: totalCount,
        hasNext: page < Math.ceil(totalCount / limit),
        hasPrev: page > 1
      }
    })


  } catch (error) {
    console.error('Error fetching students:', error)
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})



// getsingle student by id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const studentResult = await pool.query(
      'SELECT * FROM students WHERE student_id = $1',
      [id]
    )

    if (studentResult.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Student not found' })
    }

    res.json({
      success: true,
      data: studentResult.rows[0]
    })
  } 
  catch (error) {
    console.error('Error fetching student:', error)
    res.status(500).json({ success: false, error: 'Internal server error' })
  }

})




// for creating new student
router.post('/add', async (req, res) => {
  try {
    const { name, email, age, mark } = req.body
   
    if (!name || !email || !age) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name, email, and age are required' 
      })

    }

    const studentResult = await pool.query(
      'INSERT INTO students (name, email, age, mark) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, parseInt(age), mark]
    )

    res.status(201).json({
      success: true,
      data: studentResult.rows[0],
      message: 'Student added successfully'
    })

  }
  catch (error) {
    console.error('Error creating student:', error)

    if (error.code === '23505') {
      res.status(400).json({ success: false, error: 'Email already exists' })
    } else {
      res.status(500).json({ success: false, error: 'Internal server error' })
    }
  }

})



// for the update student
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, mark } = req.body;

    const result = await pool.query(
      'UPDATE students SET name = $1, email = $2, age = $3, mark = $4 WHERE student_id = $5 RETURNING *',
      [name, email, parseInt(age), mark, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Student not found' })
    }

    res.json({ success: true, data: result.rows[0], message: 'Student updated successfully' })

  } 
  catch (error) {

    console.error('Error updating student:', error)

    if (error.code === '23505') {
      res.status(400).json({ success: false, error: 'Email already exists' })
    } else {
      res.status(500).json({ success: false, error: 'Internal server error' })
    }

  }

})




// for deleting the student
router.delete('/:id', async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM students WHERE student_id = $1 RETURNING *',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }

    res.json({ success: true, message: 'Student deleted successfully', data: result.rows[0] })

  } 
  catch (error) {
    console.error('Error deleting student:', error)
    res.status(500).json({ success: false, error: 'Internal server error' })
  }
})



module.exports = router;