import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    rollNo: {
      type: String,
      required: true,
      unique: true
    },
    class: {
      type: String,
      required: true
    },
    email: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);
