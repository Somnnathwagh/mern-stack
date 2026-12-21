import React, { useState, useEffect } from 'react'
import {
  Search,
  Stethoscope,
  RefreshCw,
  Pencil,
  Save,
  X,
  Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
const ShowDiagnosis = () => 
  {
    const [diagnosiss, setDiagnosiss] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    const [editId, setEditId] = useState(null)
    const [editData, setEditData] = useState({})
    const [updatingId, setUpdatingId] = useState(null)



    // FETCH DIAGNOSIS
    const fetchDiagnosis = async () => 
    {
      try 
      {
        setLoading(true)
        const res = await api.get('/dignosis')
        setDiagnosiss(Array.isArray(res.data) ? res.data : [])
      } catch (error) 
      {
        console.error('Fetch Diagnosis Error:', error)
        toast.error('Failed to fetch diagnosis')
      } 
      finally 
      {
        setLoading(false)
      }
    }
    useEffect(() => 
    {
      fetchDiagnosis()
    }, [])




    // EDIT DIGNOSIS
  const handleEdit = (dignosis) => {
  setEditId(dignosis._id)

  setEditData({
    dignosisname: dignosis.dignosisname || '',
    department: dignosis.department?._id || '',
    status: dignosis.status || 'Active'
  })
}

  // HANDLE EDIT INPUT
  const handleChange = (e) => {
    const { name, value } = e.target

    setEditData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // CANCEL EDIT
  const resetForm = () => {
    setEditId(null)
    setEditData({})
  }

  // UPDATE dignosis
const handleUpdate = async () => {

  if (!editData.dignosisname.trim()) {
    toast.error('Please enter diagnosis name')
    return
  }

  if (!editData.department) {
    toast.error('Please select department')
    return
  }

  try {
    setSaving(true)

    const res = await api.put(
      `/dignosis/${editId}`,
      {
        dignosisname: editData.dignosisname.trim(),
        department: editData.department,
        status: editData.status
      }
    )

    setDiagnosiss(prev =>
      prev.map(item =>
        item._id === editId
          ? res.data.dignosis
          : item
      )
    )

    toast.success(
      res.data.message || 'Diagnosis updated successfully!'
    )

    resetForm()

  } catch (error) {
    console.error('Update Diagnosis Error:', error)

    toast.error(
      error.response?.data?.message ||
      'Unable to update diagnosis'
    )

  } finally {
    setSaving(false)
  }
}




    // UPDATE STATUS
    const handleStatusChange = async (id, currentStatus) => 
    {
      const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active'
      try 
      {
        setUpdatingId(id)
        const res = await api.put(`/dignosis/${id}`, 
        {
          status: newStatus
        })
        setDiagnosiss(prev =>
        prev.map(item =>
          item._id === id
            ? { ...item, status: newStatus }
            : item
        )
        )
        toast.success(
          res.data.message || 'Status updated successfully'
        )
      } 
      catch (error) 
      {
        console.error('Update Status Error:', error)
        toast.error(
        error.response?.data?.message || 'Failed to update status'
        )
      } 
      finally 
      {
        setUpdatingId(null)
      }
    }
    // SEARCH FILTER
    const filteredDiagnosis = diagnosiss.filter(item => 
    {
      const name = item.dignosisname || ''
      const department = item.department?.departmentname || ''
      const description = item.description || ''
      return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      department.toLowerCase().includes(search.toLowerCase()) ||
      description.toLowerCase().includes(search.toLowerCase())
      )
    })
    // DATE FORMAT
    const formatDate = (date) => 
    {
      if (!date) return '-'
      return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
      })
    }
    return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs text-blue-600 font-bold tracking-widest uppercase">
            DIAGNOSIS MANAGEMENT
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 mt-2">
            Show Diagnosis
          </h1>
          <p className="text-sm text-slate-400 mt-2">View and manage hospital diagnosis.</p>
        </div>
        <button onClick={fetchDiagnosis} disabled={loading} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl text-sm font-semibold transition" >
          <RefreshCw size={17} />Refresh
        </button>
      </div>
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Diagnosis</p>
              <h2 className="text-2xl font-bold text-slate-800 mt-2">{diagnosiss.length}</h2>
            </div>
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Stethoscope size={22} />
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Active Diagnosis</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2"> {diagnosiss.filter(item => item.status === 'Active').length}
          </h2>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-sm text-slate-500">Inactive Diagnosis</p>
          <h2 className="text-2xl font-bold text-red-500 mt-2">
            {diagnosiss.filter(item => item.status === 'Inactive').length}
          </h2>
        </div>
      </div>
      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* SEARCH */}
        <div className="p-5 border-b border-slate-100">
          <div className="relative w-full md:max-w-sm">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search diagnosis..." className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">Sr. No.</th>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">Diagnosis Name
                </th>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">Department
                </th>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                  Created Date
                </th>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                  Updated Date
                </th>
                <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                  Status
                </th>
                 <th className="px-5 py-4 text-xs font-bold text-slate-500 uppercase">
                  Action
                </th>
              </tr>

            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-slate-400"> Loading diagnosis...
                  </td>
                </tr>
              ) : filteredDiagnosis.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-slate-400">No diagnosis found
                  </td>
                </tr>
              ) : (
                filteredDiagnosis.map((item, index) => (
                  <tr key={item._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-500">{index + 1}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-800">

  {editId === item._id ? (

    <input
      type="text"
      name="dignosisname"
      value={editData.dignosisname}
      onChange={handleChange}
      className="w-full border rounded-lg px-3 py-2 outline-none focus:border-blue-500"
    />

  ) : (
    item.dignosisname
  )}

</td>
                    <td className="px-5 py-4 text-sm text-slate-600">

  {editId === item._id ? (

    <select
      name="department"
      value={editData.department}
      onChange={handleChange}
      className="w-full border rounded-lg px-3 py-2 outline-none focus:border-blue-500"
    >

      <option value="">Select Department</option>

      {/* Department list fetch करून departments state मध्ये ठेवा */}

    </select>

  ) : (
    item.department?.departmentname || '-'
  )}

</td>
                    <td className="px-5 py-4 text-sm text-slate-600 max-w-xs">
                      <p className="line-clamp-2">
                        {item.description}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {formatDate(item.updatedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        disabled={updatingId === item._id}
                        onClick={() =>
                          handleStatusChange(item._id, item.status)
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition disabled:opacity-50 ${
                          item.status === 'Active'
                            ? 'bg-green-500'
                            : 'bg-slate-300'
                        }`}
                        title={`Change status from ${item.status}`}
                      >

                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            item.status === 'Active'
                              ? 'translate-x-6'
                              : 'translate-x-1'
                          }`}
                        />

                      </button>

                      <span className={`ml-2 text-xs font-semibold ${
                        item.status === 'Active'
                          ? 'text-green-600'
                          : 'text-red-500'
                      }`}>
                        {item.status}
                      </span>

                    </td>

                    {/* ACTION */}
<td className="px-5 py-4">

  <div className="flex items-center gap-2">

    {editId === item._id ? (

      <>

        <button
          type="button"
          onClick={handleUpdate}
          disabled={saving}
          className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >

          {saving ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Save size={14} />
          )}

          {saving ? 'Saving...' : 'Update'}

        </button>

        <button
          type="button"
          onClick={resetForm}
          disabled={saving}
          className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
        >

          <X size={14} />
          Cancel

        </button>

      </>

    ) : (

      <button
        type="button"
        onClick={() => handleEdit(item)}
        disabled={editId !== null}
        title="Edit Diagnosis"
        className="rounded-xl bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-100 disabled:opacity-40"
      >

        <Pencil size={16} />

      </button>

    )}

  </div>

</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* TABLE FOOTER */}
        <div className="px-5 py-4 border-t border-slate-100 text-sm text-slate-500">
          Showing {filteredDiagnosis.length} of {diagnosiss.length} diagnosis
        </div>

      </div>

    </div>
  )
}

export default ShowDiagnosis
