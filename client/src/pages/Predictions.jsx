import { useEffect, useState } from 'react';
import { Sidebar } from '../components/Navbar';
import { Button, LoadingSpinner, ErrorAlert, Card } from '../components/Common';
import { studentAPI, performanceAPI } from '../services/api';
import { formatNumber, getRiskColor, getRiskBgColor, getTrend } from '../utils/helpers';

export const Predictions = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [calculating, setCalculating] = useState(false);

  useEffect(() => {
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

    fetchStudents();
  }, []);

  const handlePredict = async () => {
    if (!selectedStudent) {
      setError('Please select a student');
      return;
    }

    try {
      setCalculating(true);
      setError(null);
      const { data } = await performanceAPI.predictPerformance(selectedStudent);
      setPrediction(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get prediction');
      setPrediction(null);
    } finally {
      setCalculating(false);
    }
  };

  const getRecommendations = async () => {
    if (!selectedStudent) return [];

    try {
      const { data } = await performanceAPI.getPerformance(selectedStudent);
      const perf = data.data;
      const recommendations = [];

      if (perf.attendancePercentage < 75) {
        recommendations.push({
          icon: '📚',
          text: 'Attend more classes',
          color: 'danger'
        });
      }

      if (perf.avgMarks < 40) {
        recommendations.push({
          icon: '🎯',
          text: 'Focus on weak subjects',
          color: 'danger'
        });
      }

      if (perf.assignmentScore < 50) {
        recommendations.push({
          icon: '⏰',
          text: 'Increase assignment completion rate',
          color: 'warning'
        });
      }

      if (recommendations.length === 0) {
        recommendations.push({
          icon: '⭐',
          text: 'Keep up the excellent work!',
          color: 'success'
        });
      }

      return recommendations;
    } catch (err) {
      return [];
    }
  };

  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (prediction) {
      getRecommendations().then(setRecommendations);
    }
  }, [prediction, selectedStudent]);

  if (loading) return <div className="p-8"><LoadingSpinner /></div>;

  return (
    <Sidebar>
      <div className="p-8 space-y-8">
        <div>
          <h1 className="gradient-text text-4xl font-bold mb-2">AI Predictions 🔮</h1>
          <p className="text-gray-600">Get AI-powered performance predictions and recommendations</p>
        </div>

        {error && <ErrorAlert message={error} />}

        {/* Student Selector */}
        <Card>
          <div className="flex gap-4 flex-col sm:flex-row">
            <select
              value={selectedStudent || ''}
              onChange={(e) => {
                setSelectedStudent(e.target.value);
                setPrediction(null);
              }}
              className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-blue"
            >
              <option value="">Select a student...</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} - {student.rollNo}
                </option>
              ))}
            </select>
            <Button 
              onClick={handlePredict} 
              disabled={!selectedStudent || calculating}
              className="disabled:opacity-50"
            >
              {calculating ? '🔄 Predicting...' : '✨ Predict Score'}
            </Button>
          </div>
        </Card>

        {calculating && <LoadingSpinner />}

        {prediction && (
          <div className="space-y-8">
            {/* Prediction Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Predicted Score */}
              <Card>
                <div className="text-center">
                  <p className="text-gray-600 text-sm font-medium mb-3">Predicted Score</p>
                  <p className="text-5xl font-bold gradient-text mb-2">
                    {formatNumber(prediction.predicted_score)}
                  </p>
                  <p className="text-sm text-gray-500">/100</p>
                </div>
              </Card>

              {/* Risk Level */}
              <Card>
                <div className="text-center">
                  <p className="text-gray-600 text-sm font-medium mb-3">Risk Level</p>
                  <div className={`inline-block px-6 py-3 rounded-full border ${getRiskBgColor(prediction.risk_level)}`}>
                    <p className={`text-2xl font-bold ${getRiskColor(prediction.risk_level)}`}>
                      {prediction.risk_level}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 mt-3">
                    Confidence: {(prediction.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              </Card>

              {/* Emoji Prediction */}
              <Card>
                <div className="text-center">
                  <p className="text-gray-600 text-sm font-medium mb-3">Performance</p>
                  <div className="text-6xl mb-4">
                    {prediction.predicted_score >= 80 && '🔥'}
                    {prediction.predicted_score >= 60 && prediction.predicted_score < 80 && '👍'}
                    {prediction.predicted_score < 60 && '⚠️'}
                  </div>
                  <p className="text-sm font-semibold text-gray-700">
                    {prediction.predicted_score >= 80 && 'Excellent!'}
                    {prediction.predicted_score >= 60 && prediction.predicted_score < 80 && 'Good!'}
                    {prediction.predicted_score < 60 && 'Needs Improvement'}
                  </p>
                </div>
              </Card>
            </div>

            {/* Recommendations */}
            <Card>
              <h3 className="text-2xl font-bold mb-6">📋 Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec, i) => (
                  <div 
                    key={i}
                    className={`p-4 rounded-lg border-l-4 border-${rec.color} bg-${rec.color}/10`}
                  >
                    <p className="text-lg">{rec.icon}</p>
                    <p className="font-semibold mt-2">{rec.text}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Insights */}
            <Card>
              <h3 className="text-2xl font-bold mb-4">💡 Key Insights</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span>📊</span>
                  <span>Your predicted score is based on recent marks, attendance, and assignment performance</span>
                </li>
                <li className="flex gap-3">
                  <span>🎯</span>
                  <span>Focus on the recommendations above to improve your score</span>
                </li>
                <li className="flex gap-3">
                  <span>⏱️</span>
                  <span>Consistent effort in all areas leads to better predictions</span>
                </li>
                <li className="flex gap-3">
                  <span>📈</span>
                  <span>Regular attendance and assignment completion are key factors</span>
                </li>
              </ul>
            </Card>
          </div>
        )}

        {!prediction && selectedStudent && !calculating && (
          <Card>
            <div className="text-center py-12">
              <p className="text-4xl mb-4">🤔</p>
              <p className="text-xl font-semibold text-gray-700 mb-2">Ready to see predictions?</p>
              <p className="text-gray-600 mb-6">Click "Predict Score" to generate AI-powered predictions</p>
            </div>
          </Card>
        )}
      </div>
    </Sidebar>
  );
};
