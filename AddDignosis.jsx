
import React, { useState, useEffect } from 'react'
import { Save, RotateCcw, Stethoscope } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
const AddDignosis = () => {
  const initialFormData = {
    dignosisname: '',
    department: '', 
    status: 'Active'
  }
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(false)
  const [departmentLoading, setDepartmentLoading] = useState(false)
  const [formData, setFormData] = useState(initialFormData)

  // FETCH DEPARTMENTS
  useEffect(() => {

    const fetchDepartments = async () => {
      try {
        setDepartmentLoading(true)

        const res = await api.get('/departments')

        const departmentList = res.data.departments || res.data

        setDepartments(
          Array.isArray(departmentList)
            ? departmentList.filter(dept => dept.status === 'Active')
            : []
        )

      } catch (error) {
        console.error('Fetch Department Error:', error)
        toast.error('Failed to fetch departments')
      } finally {
        setDepartmentLoading(false)
      }
    }

    fetchDepartments()

  }, [])

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // RESET FORM
  const handleReset = () => {
    setFormData(initialFormData)
  }

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.dignosisname.trim()) {
      toast.error('Please enter diagnosis name')
      return
    }

    if (!formData.department) {
      toast.error('Please select department')
      return
    }

    try {
      setLoading(true)

      const res = await api.post('/dignosis', {
        ...formData,
        dignosisname: formData.dignosisname.trim()
      })

      toast.success(
        res.data.message || 'Diagnosis added successfully!'
      )

      handleReset()

    } catch (error) {
      console.error(
        'Add Diagnosis Error:',
        error.response?.data || error
      )

      toast.error(
        error.response?.data?.message ||
        'Failed to add diagnosis'
      )

    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    "w-full h-12 px-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 text-sm transition bg-white"

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div>
        <p className="text-xs text-blue-600 font-bold tracking-widest uppercase">
          DIAGNOSIS MANAGEMENT
        </p>

        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 mt-2">
          Add Diagnosis
        </h1>

        <p className="text-sm text-slate-400 mt-2">
          Register and manage hospital diagnoses.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-8">

        {/* CARD HEADER */}
        <div className="flex items-center gap-3 mb-7">

          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Stethoscope size={24} />
          </div>

          <div>
            <h3 className="font-bold text-slate-800">
              Diagnosis Information
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Enter diagnosis details below
            </p>
          </div>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* DIAGNOSIS NAME */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Diagnosis Name*
              </label>

              <input
                type="text"
                name="dignosisname"
                value={formData.dignosisname}
                onChange={handleChange}
                placeholder="Enter diagnosis name"
                className={inputClass}
                required
              />
            </div>

            {/* DEPARTMENT */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Department*
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className={inputClass}
                required
                disabled={departmentLoading}
              >
                <option value="">
                  {departmentLoading
                    ? 'Loading...'
                    : 'Select Department'}
                </option>

                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.departmentname}
                  </option>
                ))}

              </select>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3 mt-8">

            <button
              type="submit"
              disabled={loading || departmentLoading}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md shadow-blue-100 transition"
            >
              <Save size={17} />
              {loading ? 'Saving...' : 'Submit'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-semibold transition"
            >
              <RotateCcw size={17} />
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default AddDignosis
