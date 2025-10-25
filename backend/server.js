
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const studentRoutes = require('./routes/students')

const app = express();
const PORT = process.env.PORT || 5000


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))


app.use('/api/students', studentRoutes)


app.get('/', (req, res) => {
  res.send("root is running")
})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})