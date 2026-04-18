# 🚀 Complete Setup Guide

This guide will walk you through setting up the entire Student Performance System.

## ⏱️ Expected Setup Time: 10-15 minutes

## 📋 Prerequisites Checklist

- [ ] Node.js v18+ installed (`node --version`)
- [ ] Python 3.8+ installed (`python --version`)
- [ ] MongoDB running (local or MongoDB Atlas)
- [ ] Git (for version control)
- [ ] Text editor (VS Code recommended)

## 🔧 Step-by-Step Installation

### Step 1: MongoDB Setup (2 mins)

**Option A: Local MongoDB**
```bash
# Windows
Download from https://www.mongodb.com/try/download/community

# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install -y mongodb

# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free tier available)
3. Create cluster
4. Get connection string
5. Update `MONGO_URI` in `server/.env`

Check connection:
```bash
mongosh "mongodb://localhost:27017"
```

### Step 2: ML Service Setup (3-4 mins)

```bash
# Navigate to ML service
cd ml-service

# Create virtual environment (recommended)
python -m venv venv

# Activate environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train the model (generates dummy data)
python train_model.py
# You should see:
# ✅ Models trained and saved!
# Score Model R² Score: 0.9XXX
# Risk Model Accuracy: 0.9XXX

# Start ML service
uvicorn app:app --reload --port 8001
# You should see:
# INFO:     Uvicorn running on http://0.0.0.0:8001
```

**Keep this terminal open!**

### Step 3: Backend Setup (3-4 mins)

**Open a NEW terminal window**

```bash
# Navigate to server
cd server

# Install dependencies
npm install

# Your server/.env should have:
# MONGO_URI=mongodb://localhost:27017/student_performance
# PORT=5000
# ML_SERVICE_URL=http://localhost:8001

# Start the server
npm run dev
# You should see:
# ✅ MongoDB Connected
# ✅ Server running on http://localhost:5000
# 📊 ML Service URL: http://localhost:8001
```

**Keep this terminal open!**

### Step 4: Frontend Setup (3-4 mins)

**Open a NEW terminal window**

```bash
# Navigate to client
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
# You should see:
# VITE v5.0.0  ready in XXX ms
# ➜  Local:   http://localhost:3000/
```

**Keep this terminal open!**

## ✅ Verification Checklist

After running all three services:

- [ ] ML Service running on http://localhost:8001
  ```bash
  curl http://localhost:8001/health
  # Should return: {"status":"healthy","service":"ML Service"}
  ```

- [ ] Backend running on http://localhost:5000
  ```bash
  curl http://localhost:5000/api/health
  # Should return: {"status":"OK","service":"Student Performance Backend"}
  ```

- [ ] Frontend running on http://localhost:3000
  - Open http://localhost:3000 in browser
  - Should see styled dashboard

## 🧪 Quick Test

### 1. Add a Student (1 min)
1. Go to http://localhost:3000/students
2. Fill form:
   - Name: `John Doe`
   - Roll No: `001`
   - Class: `10A`
3. Click "Add Student" ✅
4. See success message

### 2. Add Performance Data (2 mins)
1. Select "Marks" tab
2. Select the student you just added
3. Add marks:
   - Subject: `Mathematics`
   - Marks: `85`
4. Click "Add Marks" ✅
5. Repeat for Attendance and Assignment tabs

**Add Attendance:**
- Total Days: `100`
- Attended Days: `90`
- Month: `2024-04`

**Add Assignment:**
- Title: `Project Work`
- Score: `88`

### 3. View Dashboard (1 min)
1. Go to http://localhost:3000/
2. Select the student
3. See charts and statistics updating

### 4. Get AI Prediction (1 min)
1. Go to http://localhost:3000/profile
2. Select the student
3. Click "Predict Score"
4. See prediction and recommendations! 🎉

## 📊 Understanding the Architecture

```
User (Browser)
    ↓
    ↓ (HTTP/REST)
    ↓
Frontend (React + Vite)
    ↓
    ↓ (API Calls via Axios)
    ↓
Backend (Express + MongoDB)
    ↓
    ├→ Database (MongoDB)
    │
    ├→ ML Service (FastAPI)
    │    └→ ML Models (scikit-learn)
    │
    └→ Response to Frontend
```

## 🎨 UI Features to Explore

- **Dashboard**: Line charts, pie charts, stat cards
- **Students**: CRUD operations with form validation
- **Predictions**: AI predictions with recommendations
- **Responsive**: Works on mobile, tablet, desktop
- **Glassmorphism**: Modern frosted glass UI effect

## 🔄 Common Tasks

### Stop All Services
Press `Ctrl+C` in each terminal

### Restart Backend
```bash
# In server terminal
Ctrl+C
npm run dev
```

### Clear MongoDB Data
```bash
mongosh
use student_performance
db.students.deleteMany({})
db.marks.deleteMany({})
db.attendances.deleteMany({})
db.assignments.deleteMany({})
exit
```

### Retrain ML Models
```bash
# In ml-service terminal
Ctrl+C
python train_model.py
uvicorn app:app --reload --port 8001
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to MongoDB"
```
Solution:
1. Check if MongoDB is running
2. Verify connection string in server/.env
3. Try: mongosh "mongodb://localhost:27017"
```

### Issue: "ML Service not connecting"
```
Solution:
1. Check if ml-service is running on port 8001
2. Verify ML_SERVICE_URL in server/.env
3. Run: curl http://localhost:8001/health
```

### Issue: "Port 3000 already in use"
```
Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

macOS/Linux:
lsof -i :3000
kill -9 <PID>
```

### Issue: "npm install fails"
```
Solution:
1. Delete node_modules: rm -rf node_modules
2. Clear cache: npm cache clean --force
3. Reinstall: npm install
```

### Issue: "Python venv not activating"
```
Solution:
# Make sure you're in ml-service directory
cd ml-service

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate
```

## 📈 Next Steps

1. **Customize UI**: Edit colors in `client/tailwind.config.js`
2. **Add More Features**: 
   - Student comparison
   - PDF reports
   - Email notifications
3. **Deploy**: 
   - Frontend: Netlify, Vercel
   - Backend: Heroku, Railway
   - ML Service: AWS, GCP
4. **Scale ML**: Try advanced models (LSTM, XGBoost)

## 🎓 Learning Resources

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/learn)
- [Express.js Guide](https://expressjs.com/en/starter/basic-routing.html)
- [MongoDB Documentation](https://docs.mongodb.com/manual/)
- [FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 💡 Pro Tips

1. **Use VS Code**: Install "REST Client" extension for API testing
2. **Debug**: Use browser DevTools (F12) to check API calls
3. **Hot Reload**: Frontend auto-reloads on save
4. **Nodemon**: Backend auto-restarts on file save
5. **Uvicorn**: ML service auto-reloads with --reload flag

## ✨ You're All Set!

You now have a complete, production-ready Student Performance System with:
- ✅ Modern React frontend
- ✅ Express backend with MongoDB
- ✅ AI predictions with scikit-learn
- ✅ Professional glassmorphism UI
- ✅ Full CRUD operations
- ✅ Real-time charts and analytics

Happy developing! 🚀

Need help? Check the main README.md for more details.
