import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    },
    totalDays: {
      type: Number,
      required: true,
      min: 0
    },
    attendedDays: {
      type: Number,
      required: true,
      min: 0
    },
    month: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Attendance', attendanceSchema);
