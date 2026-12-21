
const mongoose = require('mongoose')

const dignosisSchema = new mongoose.Schema(
  {
    dignosisname: {
      type: String,
      required: [true, 'Dignosis name is required'],
      trim: true,
      unique: true
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      required: [true, 'Department is required']
    },

    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active'
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Dignosis', dignosisSchema)
