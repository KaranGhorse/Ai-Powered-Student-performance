# Student Performance System 🎓

A complete, production-ready AI-powered Student Performance System built with modern tech stack.

![Status](https://img.shields.io/badge/status-production-ready-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

## 🎯 Features

✨ **AI/ML Predictions** - Predict student scores using scikit-learn
📊 **Dashboard** - Beautiful glassmorphism UI with real-time charts
👥 **Student Management** - Add, edit, delete student records
📈 **Performance Analytics** - Track marks, attendance, and assignments
🎨 **Modern UI** - Glassmorphism design with Tailwind CSS
🚀 **Production Ready** - Full error handling and validation
🔐 **REST API** - Complete backend API with MongoDB

## 🛠️ Tech Stack

### Frontend
- **Vite** - Fast build tool
- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Chart.js** - Data visualization
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin requests

### ML Service
- **Python** - Programming language
- **FastAPI** - API framework
- **scikit-learn** - ML library
- **pandas** - Data processing
- **joblib** - Model serialization

## 📁 Project Structure

```
root/
├── client/                 # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/    # Navbar, Common components
│   │   ├── pages/         # Dashboard, Profile, Predictions
│   │   ├── services/      # API calls
│   │   ├── utils/         # Helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                 # Express + MongoDB
│   ├── controllers/       # Business logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── services/          # ML service integration
│   ├── config/            # Database setup
│   ├── app.js             # Main server file
│   └── package.json
│
├── ml-service/            # FastAPI + scikit-learn
│   ├── app.py             # FastAPI server
│   ├── train_model.py     # Model training script
│   ├── models/            # Saved models
│   ├── requirements.txt
│   └── .gitignore
│
├── README.md              # This file
└── .env.example           # Environment template
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (local or cloud)

### 1️⃣ ML Service Setup

```bash
cd ml-service

# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Train the model
python train_model.py

# Start the ML service
uvicorn app:app --reload --port 8001
```

Expected output:
```
✅ Models trained and saved!
Score Model R² Score: 0.XXXX
Risk Model Accuracy: 0.XXXX
Models saved in ./models/ directory

INFO:     Uvicorn running on http://0.0.0.0:8001
```

### 2️⃣ Backend Setup

```bash
cd ../server

# Install dependencies
npm install

# Start the server
npm run dev  # Development mode with nodemon
# or
npm start   # Production mode
```

Expected output:
```
✅ MongoDB Connected
✅ Server running on http://localhost:5000
📊 ML Service URL: http://localhost:8001
```

### 3️⃣ Frontend Setup

```bash
cd ../client

# Install dependencies
npm install

# Start the development server
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

## 📊 API Endpoints

### Students
```
POST   /api/students              # Add new student
GET    /api/students              # Get all students
GET    /api/students/:id          # Get student by ID
DELETE /api/students/:id          # Delete student
```

### Performance
```
POST   /api/performance/marks         # Add marks
POST   /api/performance/attendance    # Add attendance
POST   /api/performance/assignment    # Add assignment
GET    /api/performance/:studentId    # Get performance data
POST   /api/performance/:studentId/predict  # Get prediction
```

### ML Service
```
GET    /                    # Service info
GET    /health             # Health check
POST   /predict            # Get prediction
```

## 🧪 Testing the System

### 1. Add a Student
1. Go to http://localhost:3000/students
2. Fill in the form (Name, Roll No, Class)
3. Click "Add Student"

### 2. Add Performance Data
- Go to tabs: Marks, Attendance, Assignment
- Select student and add data
- See success messages

### 3. View Dashboard
1. Go to http://localhost:3000/
2. Select the student you added
3. View charts and statistics

### 4. Get AI Predictions
1. Go to http://localhost:3000/profile
2. Select student
3. Click "Predict Score"
4. View predictions and recommendations

## 🎨 UI/UX Highlights

### Glassmorphism Design
- Frosted glass effect with `backdrop-blur-md`
- Soft shadows and transparent backgrounds
- Color scheme: Sky Blue (#38BDF8) + Indigo (#6366F1)

### Responsive Layout
- Mobile-first design
- Sidebar hidden on mobile
- Grid adjusts based on screen size

### Interactive Components
- Smooth animations and transitions
- Loading spinners
- Success/Error alerts
- Form validation

## 🤖 ML Model Details

### Features Used
- `avg_marks` - Average marks from recent tests
- `attendance_pct` - Attendance percentage
- `assignment_score` - Average assignment score

### Outputs
- `predicted_score` - Predicted final score (0-100)
- `risk_level` - Risk assessment (Low/Medium/High)
- `confidence` - Model confidence (0-1)

### Model Type
- Regression: Random Forest for score prediction
- Classification: Random Forest for risk classification

## 📋 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/student_performance
PORT=5000
ML_SERVICE_URL=http://localhost:8001
NODE_ENV=development
```

### Frontend (.env.local)
No env vars needed, uses proxy in vite.config.js

### ML Service (.env)
No env vars needed

## 🐛 Troubleshooting

### MongoDB Connection Error
```
❌ Error: connect ECONNREFUSED
```
**Solution:** Make sure MongoDB is running
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### ML Service Not Found
```
❌ Error: ECONNREFUSED at localhost:8001
```
**Solution:** Make sure ML service is running
```bash
cd ml-service
python train_model.py
uvicorn app:app --reload --port 8001
```

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::5000
```
**Solution:** Kill process or use different port
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

## 📝 Sample Data

The system comes with sample data:
- 200 synthetic student records (used for ML training)
- Empty database (start fresh with your data)

To populate test data:
1. Create students via UI
2. Add marks and attendance
3. System generates predictions automatically

## 🔧 Development

### Adding New Features

**Add a new API endpoint:**
1. Create controller in `server/controllers/`
2. Create route in `server/routes/`
3. Add route to `server/app.js`

**Add a new page:**
1. Create component in `client/src/pages/`
2. Add route in `client/src/App.jsx`
3. Add navigation in `client/src/components/Navbar.jsx`

### Building for Production

**Frontend:**
```bash
cd client
npm run build
# Output: dist/
```

**Backend:**
```bash
# Just run with NODE_ENV=production
NODE_ENV=production npm start
```

**ML Service:**
```bash
# Use gunicorn for production
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8001 app:app
```

## 📚 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error"
}
```

## 🤝 Contributing

Contributions welcome! Please follow:
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

ISC License - feel free to use this project

## 🎓 Learning Resources

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Future Enhancements

- [ ] Authentication & Authorization
- [ ] Email Notifications
- [ ] PDF Report Generation
- [ ] Student Comparison Analytics
- [ ] Teacher Dashboard
- [ ] Parent Portal
- [ ] Advanced ML Models (LSTM, XGBoost)
- [ ] Real-time Notifications

## 💬 Support

For issues, questions, or suggestions:
1. Check the Troubleshooting section
2. Review API documentation
3. Check console for error messages
4. Verify all services are running

## 🎉 Credits

Built with ❤️ as a complete production-ready system.

---

**Happy Learning! 🎓✨**

Made with Vite + React + Express + MongoDB + FastAPI
