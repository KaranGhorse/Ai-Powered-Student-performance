import Marks from '../models/Marks.js';
import Attendance from '../models/Attendance.js';
import Assignment from '../models/Assignment.js';
import axios from 'axios';

export const addMarks = async (req, res) => {
  try {
    const { studentId, subject, marks } = req.body;

    if (!studentId || !subject || marks === undefined) {
      return res.status(400).json({
        success: false,
        message: 'StudentId, Subject, and Marks are required'
      });
    }

    const mark = new Marks({
      studentId,
      subject,
      marks
    });

    await mark.save();

    res.status(201).json({
      success: true,
      message: 'Marks added successfully',
      data: mark
    });
  } catch (error) {
    console.error('Error adding marks:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding marks',
      error: error.message
    });
  }
};

export const addAttendance = async (req, res) => {
  try {
    const { studentId, totalDays, attendedDays, month } = req.body;

    if (!studentId || totalDays === undefined || attendedDays === undefined) {
      return res.status(400).json({
        success: false,
        message: 'StudentId, totalDays, and attendedDays are required'
      });
    }

    const attendance = new Attendance({
      studentId,
      totalDays,
      attendedDays,
      month: month || new Date().toISOString().split('T')[0]
    });

    await attendance.save();

    res.status(201).json({
      success: true,
      message: 'Attendance added successfully',
      data: attendance
    });
  } catch (error) {
    console.error('Error adding attendance:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding attendance',
      error: error.message
    });
  }
};

export const addAssignment = async (req, res) => {
  try {
    const { studentId, title, score } = req.body;

    if (!studentId || !title || score === undefined) {
      return res.status(400).json({
        success: false,
        message: 'StudentId, Title, and Score are required'
      });
    }

    const assignment = new Assignment({
      studentId,
      title,
      score
    });

    await assignment.save();

    res.status(201).json({
      success: true,
      message: 'Assignment added successfully',
      data: assignment
    });
  } catch (error) {
    console.error('Error adding assignment:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding assignment',
      error: error.message
    });
  }
};

export const getPerformance = async (req, res) => {
  try {
    const { studentId } = req.params;

    const marks = await Marks.find({ studentId }).sort({ date: -1 });
    const attendance = await Attendance.find({ studentId }).sort({ createdAt: -1 });
    const assignments = await Assignment.find({ studentId }).sort({ date: -1 });

    let avgMarks = 0;
    if (marks.length > 0) {
      avgMarks = marks.reduce((sum, m) => sum + m.marks, 0) / marks.length;
    }

    let attendancePercentage = 0;
    if (attendance.length > 0) {
      const latestAttendance = attendance[0];
      attendancePercentage = (latestAttendance.attendedDays / latestAttendance.totalDays) * 100;
    }

    let assignmentScore = 0;
    if (assignments.length > 0) {
      assignmentScore = assignments.reduce((sum, a) => sum + a.score, 0) / assignments.length;
    }

    // Group marks by subject
    const marksBySubject = {};
    marks.forEach(mark => {
      if (!marksBySubject[mark.subject]) {
        marksBySubject[mark.subject] = [];
      }
      marksBySubject[mark.subject].push(mark.marks);
    });

    const subjectPerformance = Object.keys(marksBySubject).map(subject => ({
      subject,
      average: (marksBySubject[subject].reduce((a, b) => a + b, 0) / marksBySubject[subject].length).toFixed(2),
      total: marksBySubject[subject].length
    }));

    res.status(200).json({
      success: true,
      data: {
        avgMarks: avgMarks.toFixed(2),
        attendancePercentage: attendancePercentage.toFixed(2),
        assignmentScore: assignmentScore.toFixed(2),
        totalMarks: marks.length,
        totalAssignments: assignments.length,
        subjectPerformance,
        markHistory: marks.slice(0, 10),
        assignmentHistory: assignments.slice(0, 10)
      }
    });
  } catch (error) {
    console.error('Error fetching performance:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching performance',
      error: error.message
    });
  }
};

export const predictPerformance = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Get performance data
    const marks = await Marks.find({ studentId });
    const attendance = await Attendance.find({ studentId }).sort({ createdAt: -1 });
    const assignments = await Assignment.find({ studentId });

    if (marks.length === 0 || attendance.length === 0 || assignments.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient data for prediction. Please add marks, attendance, and assignments.'
      });
    }

    const avgMarks = marks.reduce((sum, m) => sum + m.marks, 0) / marks.length;
    const latestAttendance = attendance[0];
    const attendancePercentage = (latestAttendance.attendedDays / latestAttendance.totalDays) * 100;
    const assignmentScore = assignments.reduce((sum, a) => sum + a.score, 0) / assignments.length;

    // Call ML service
    const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8001';
    
    const prediction = await axios.post(`${mlServiceUrl}/predict`, {
      avg_marks: avgMarks,
      attendance_pct: attendancePercentage,
      assignment_score: assignmentScore
    });

    res.status(200).json({
      success: true,
      data: prediction.data
    });
  } catch (error) {
    console.error('Error predicting performance:', error);
    res.status(500).json({
      success: false,
      message: 'Error predicting performance',
      error: error.response?.data || error.message
    });
  }
};
