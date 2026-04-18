import { useEffect, useState } from 'react';
import { Line, Pie } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import { Sidebar } from '../components/Navbar';
import { StatCard, LoadingSpinner, ErrorAlert } from '../components/Common';
import { studentAPI, performanceAPI } from '../services/api';
import { formatNumber } from '../utils/helpers';

export const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [performance, setPerformance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await studentAPI.getStudents();
        setStudents(data.data || []);
        
        if (data.data && data.data.length > 0) {
          setSelectedStudent(data.data[0]._id);
        }
      } catch (err) {
        setError('Failed to load students');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!selectedStudent) return;

    const fetchPerformance = async () => {
      try {
        setLoading(true);
        const { data } = await performanceAPI.getPerformance(selectedStudent);
        setPerformance(data.data);
      } catch (err) {
        setError('Failed to load performance data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, [selectedStudent]);

  if (loading) return <div className="p-8"><LoadingSpinner /></div>;

  return (
    <Sidebar>
      <div className="p-8 space-y-8">
        <div>
          <h1 className="gradient-text text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Track student performance and progress</p>
        </div>

        {error && <ErrorAlert message={error} />}

        {/* Student Selector */}
        <div className="glass-card p-6">
          <label className="block text-sm font-semibold mb-3">Select Student</label>
          <select
            value={selectedStudent || ''}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
          >
            <option value="">Choose a student...</option>
            {students.map((student) => (
              <option key={student._id} value={student._id}>
                {student.name} - {student.rollNo}
              </option>
            ))}
          </select>
        </div>

        {performance && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard 
                label="Average Marks" 
                value={formatNumber(performance.avgMarks)} 
                icon="📚"
              />
              <StatCard 
                label="Attendance %" 
                value={formatNumber(performance.attendancePercentage)} 
                icon="✋"
              />
              <StatCard 
                label="Assignment Score" 
                value={formatNumber(performance.assignmentScore)} 
                icon="📝"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Line Chart */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">Progress Trend</h3>
                <Line
                  data={{
                    labels: performance.markHistory.map((_, i) => `Test ${i + 1}`),
                    datasets: [{
                      label: 'Marks',
                      data: performance.markHistory.map(m => m.marks),
                      borderColor: '#38BDF8',
                      backgroundColor: '#E0F2FE',
                      borderWidth: 3,
                      fill: true,
                      tension: 0.4,
                    }]
                  }}
                  options={{
                    responsive: true,
                    plugins: { legend: { display: true } }
                  }}
                />
              </div>

              {/* Pie Chart */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">Subject Performance</h3>
                {performance.subjectPerformance.length > 0 ? (
                  <Pie
                    data={{
                      labels: performance.subjectPerformance.map(s => s.subject),
                      datasets: [{
                        data: performance.subjectPerformance.map(s => s.average),
                        backgroundColor: [
                          '#38BDF8',
                          '#6366F1',
                          '#22C55E',
                          '#FACC15',
                          '#EF4444'
                        ],
                        borderColor: 'white',
                        borderWidth: 2,
                      }]
                    }}
                    options={{
                      responsive: true,
                      plugins: { legend: { display: true, position: 'bottom' } }
                    }}
                  />
                ) : (
                  <p className="text-gray-500 text-center py-8">No subject data available</p>
                )}
              </div>
            </div>

            {/* Subject Performance Table */}
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-4">Subject Breakdown</h3>
              {performance.subjectPerformance.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b-2 border-light-blue">
                      <tr>
                        <th className="px-4 py-2 text-left">Subject</th>
                        <th className="px-4 py-2 text-left">Average</th>
                        <th className="px-4 py-2 text-left">Tests</th>
                      </tr>
                    </thead>
                    <tbody>
                      {performance.subjectPerformance.map((subject, i) => (
                        <tr key={i} className="border-b border-light-blue hover:bg-light-blue/30">
                          <td className="px-4 py-3">{subject.subject}</td>
                          <td className="px-4 py-3 font-semibold">{subject.average}/100</td>
                          <td className="px-4 py-3">{subject.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500 py-4">No subject performance data</p>
              )}
            </div>
          </>
        )}
      </div>
    </Sidebar>
  );
};
