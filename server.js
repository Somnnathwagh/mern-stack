
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.send('MERN Admin API Running')
})

// EXISTING ROUTES
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/employees', require('./routes/employeeRoutes'))
app.use('/api/students', require('./routes/studentRoutes'))
app.use('/api/departments', require('./routes/departmentRoutes'))
app.use('/api/doctors', require('./routes/doctorRoutes'))

// DIAGNOSIS ROUTE

app.use('/api/dignosis', require('./routes/dignosisRoutes'))


const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
  })
})
