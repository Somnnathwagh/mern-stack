const express = require('express')
const router = express.Router()
const Dignosis = require('../models/Dignosis')
const Department = require('../models/Department')

// ==========================================
// GET ALL DIGNOSIS
// GET /api/dignosis
// ==========================================

router.get('/', async (req, res) => {
  try {
    const dignosis = await Dignosis.find()
      .populate('department', 'departmentname')
      .sort({ createdAt: -1 })

    res.status(200).json(dignosis)

  } catch (error) {
    console.error('Get Dignosis Error:', error)

    res.status(500).json({
      message: 'Failed to fetch diagnosis'
    })
  }
})


// ==========================================
// ADD DIGNOSIS
// POST /api/dignosis
// ==========================================

router.post('/', async (req, res) => {
  try {
    const { dignosisname, department, status } = req.body

    // Required validation
    if (!dignosisname || !dignosisname.trim() || !department) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      })
    }

    // Department validation
    const departmentData = await Department.findOne({
      _id: department,
      status: 'Active'
    })

    if (!departmentData) {
      return res.status(400).json({
        message: 'Please select an active department'
      })
    }

    // Duplicate diagnosis validation
    const existingDignosis = await Dignosis.findOne({
      dignosisname: dignosisname.trim()
    })

    if (existingDignosis) {
      return res.status(400).json({
        message: 'Diagnosis already exists'
      })
    }

    // Create diagnosis
    const dignosis = await Dignosis.create({
      dignosisname: dignosisname.trim(),
      department,
      status: status || 'Active'
    })

    const savedDignosis = await Dignosis.findById(dignosis._id)
      .populate('department', 'departmentname')

    res.status(201).json({
      message: 'Diagnosis added successfully',
      dignosis: savedDignosis
    })

  } catch (error) {
    console.error('Add Dignosis Error:', error)

    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Diagnosis already exists'
      })
    }

    res.status(500).json({
      message: 'Failed to add diagnosis'
    })
  }
})


// ==========================================
// UPDATE DIGNOSIS
// PUT /api/dignosis/:id
// ==========================================

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const {
      dignosisname,
      department,
      status
    } = req.body

    const dignosis = await Dignosis.findById(id)

    if (!dignosis) {
      return res.status(404).json({
        message: 'Diagnosis not found'
      })
    }

    // Diagnosis name validation
    if (dignosisname !== undefined) {

      if (!dignosisname.trim()) {
        return res.status(400).json({
          message: 'Diagnosis name is required'
        })
      }

      const existingDignosis = await Dignosis.findOne({
        dignosisname: dignosisname.trim(),
        _id: { $ne: id }
      })

      if (existingDignosis) {
        return res.status(400).json({
          message: 'Diagnosis already exists'
        })
      }

      dignosis.dignosisname = dignosisname.trim()
    }

    // Department validation
    if (department !== undefined) {

      const departmentData = await Department.findOne({
        _id: department,
        status: 'Active'
      })

      if (!departmentData) {
        return res.status(400).json({
          message: 'Please select an active department'
        })
      }

      dignosis.department = department
    }

    // Status validation
    if (status !== undefined) {

      if (!['Active', 'Inactive'].includes(status)) {
        return res.status(400).json({
          message: 'Invalid status'
        })
      }

      dignosis.status = status
    }

    await dignosis.save()

    const updatedDignosis = await Dignosis.findById(id)
      .populate('department', 'departmentname')

    res.status(200).json({
      message: 'Diagnosis updated successfully',
      dignosis: updatedDignosis
    })

  } catch (error) {
    console.error('Update Dignosis Error:', error)

    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Diagnosis already exists'
      })
    }

    res.status(500).json({
      message: 'Failed to update diagnosis'
    })
  }
})


// ==========================================
// DELETE DIGNOSIS
// DELETE /api/dignosis/:id
// ==========================================

router.delete('/:id', async (req, res) => {
  try {

    const dignosis = await Dignosis.findByIdAndDelete(req.params.id)

    if (!dignosis) {
      return res.status(404).json({
        message: 'Diagnosis not found'
      })
    }

    res.status(200).json({
      message: 'Diagnosis deleted successfully'
    })

  } catch (error) {
    console.error('Delete Dignosis Error:', error)

    res.status(500).json({
      message: 'Failed to delete diagnosis'
    })
  }
})

module.exports = router
