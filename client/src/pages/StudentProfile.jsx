import { useEffect, useState } from 'react';
import { Sidebar } from '../components/Navbar';
import { Button, ErrorAlert, SuccessAlert, LoadingSpinner, Card } from '../components/Common';
import { studentAPI, performanceAPI } from '../services/api';

export const StudentProfile = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [currentTab, setCurrentTab] = useState('marks');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Form states
  const [newStudent, setNewStudent] = useState({ name: '', rollNo: '', class: '', email: '' });
  const [markData, setMarkData] = useState({ studentId: '', subject: '', marks: '' });
  const [attendanceData, setAttendanceData] = useState({ studentId: '', totalDays: '', attendedDays: '', month: '' });
  const [assignmentData, setAssignmentData] = useState({ studentId: '', title: '', score: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const { data } = await studentAPI.getStudents();
      setStudents(data.data || []);
    } catch (err) {
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await studentAPI.addStudent(newStudent);
      setSuccess('✅ Student added successfully!');
      setNewStudent({ name: '', rollNo: '', class: '', email: '' });
      fetchStudents();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMarks = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await performanceAPI.addMarks(markData);
      setSuccess('✅ Marks added successfully!');
      setMarkData({ studentId: '', subject: '', marks: '' });
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add marks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAttendance = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await performanceAPI.addAttendance(attendanceData);
      setSuccess('✅ Attendance added successfully!');
      setAttendanceData({ studentId: '', totalDays: '', attendedDays: '', month: '' });
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAssignment = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await performanceAPI.addAssignment(assignmentData);
      setSuccess('✅ Assignment added successfully!');
      setAssignmentData({ studentId: '', title: '', score: '' });
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add assignment');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setLoading(true);
        await studentAPI.deleteStudent(id);
        setSuccess('✅ Student deleted successfully!');
        fetchStudents();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Failed to delete student');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Sidebar>
      <div className="p-8 space-y-8">
        <div>
          <h1 className="gradient-text text-4xl font-bold mb-2">Student Management</h1>
          <p className="text-gray-600">Manage student records and their performance data</p>
        </div>

        {error && <ErrorAlert message={error} />}
        {success && <SuccessAlert message={success} />}

        {loading && currentTab !== 'students' && <LoadingSpinner />}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['students', 'marks', 'attendance', 'assignment'].map((tab) => (
            <button
              key={tab}
              onClick={() => setCurrentTab(tab)}
              className={`glass-card px-6 py-3 rounded-lg capitalize transition-all ${
                currentTab === tab ? 'bg-sky-blue text-white' : 'hover:bg-light-blue'
              }`}
            >
              {tab === 'students' && '👥'}
              {tab === 'marks' && '📚'}
              {tab === 'attendance' && '✋'}
              {tab === 'assignment' && '📝'}
              {' '}{tab}
            </button>
          ))}
        </div>

        {/* Students Tab */}
        {currentTab === 'students' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add Student Form */}
            <Card>
              <h3 className="text-2xl font-bold mb-6">Add New Student 🎓</h3>
              <form onSubmit={handleAddStudent} className="space-y-4">
                <input
                  type="text"
                  placeholder="Student Name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                  required
                />
                <input
                  type="text"
                  placeholder="Roll Number"
                  value={newStudent.rollNo}
                  onChange={(e) => setNewStudent({...newStudent, rollNo: e.target.value})}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                  required
                />
                <input
                  type="text"
                  placeholder="Class"
                  value={newStudent.class}
                  onChange={(e) => setNewStudent({...newStudent, class: e.target.value})}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                  required
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                />
                <Button className="w-full">Add Student</Button>
              </form>
            </Card>

            {/* Students List */}
            <div>
              <h3 className="text-2xl font-bold mb-6">All Students ({students.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {students.map((student) => (
                  <div key={student._id} className="glass-card p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.rollNo} - {student.class}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteStudent(student._id)}
                      className="text-danger hover:scale-110 transition text-lg"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Marks Tab */}
        {currentTab === 'marks' && (
          <Card>
            <h3 className="text-2xl font-bold mb-6">Add Marks 📚</h3>
            <form onSubmit={handleAddMarks} className="space-y-4 max-w-md">
              <select
                value={markData.studentId}
                onChange={(e) => setMarkData({...markData, studentId: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>{s.name} - {s.rollNo}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Subject Name"
                value={markData.subject}
                onChange={(e) => setMarkData({...markData, subject: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <input
                type="number"
                placeholder="Marks (0-100)"
                min="0"
                max="100"
                value={markData.marks}
                onChange={(e) => setMarkData({...markData, marks: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <Button className="w-full">Add Marks</Button>
            </form>
          </Card>
        )}

        {/* Attendance Tab */}
        {currentTab === 'attendance' && (
          <Card>
            <h3 className="text-2xl font-bold mb-6">Add Attendance ✋</h3>
            <form onSubmit={handleAddAttendance} className="space-y-4 max-w-md">
              <select
                value={attendanceData.studentId}
                onChange={(e) => setAttendanceData({...attendanceData, studentId: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>{s.name} - {s.rollNo}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Total Days"
                value={attendanceData.totalDays}
                onChange={(e) => setAttendanceData({...attendanceData, totalDays: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <input
                type="number"
                placeholder="Attended Days"
                value={attendanceData.attendedDays}
                onChange={(e) => setAttendanceData({...attendanceData, attendedDays: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <input
                type="text"
                placeholder="Month (YYYY-MM)"
                value={attendanceData.month}
                onChange={(e) => setAttendanceData({...attendanceData, month: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
              />
              <Button className="w-full">Add Attendance</Button>
            </form>
          </Card>
        )}

        {/* Assignment Tab */}
        {currentTab === 'assignment' && (
          <Card>
            <h3 className="text-2xl font-bold mb-6">Add Assignment 📝</h3>
            <form onSubmit={handleAddAssignment} className="space-y-4 max-w-md">
              <select
                value={assignmentData.studentId}
                onChange={(e) => setAssignmentData({...assignmentData, studentId: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>{s.name} - {s.rollNo}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Assignment Title"
                value={assignmentData.title}
                onChange={(e) => setAssignmentData({...assignmentData, title: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <input
                type="number"
                placeholder="Score (0-100)"
                min="0"
                max="100"
                value={assignmentData.score}
                onChange={(e) => setAssignmentData({...assignmentData, score: e.target.value})}
                className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
                required
              />
              <Button className="w-full">Add Assignment</Button>
            </form>
          </Card>
        )}
      </div>
    </Sidebar>
  );
};
