# Quick Reference

## 🚀 Start Everything (3 terminals)

### Terminal 1: ML Service
```bash
cd ml-service
python train_model.py
uvicorn app:app --reload --port 8001
```

### Terminal 2: Backend
```bash
cd server
npm install  # First time only
npm run dev
```

### Terminal 3: Frontend
```bash
cd client
npm install  # First time only
npm run dev
```

Visit: http://localhost:3000

---

## 📁 Key Files Structure

```
✅ Frontend (client/)
   ├── index.html                    - Entry point
   ├── vite.config.js               - Build config
   ├── tailwind.config.js            - Style config
   ├── src/App.jsx                   - Main component
   ├── src/main.jsx                  - App entry
   ├── src/index.css                 - Global styles
   ├── src/pages/
   │   ├── Dashboard.jsx             - Charts & stats
   │   ├── StudentProfile.jsx        - CRUD forms
   │   └── Predictions.jsx           - AI predictions
   ├── src/components/
   │   ├── Navbar.jsx                - Navigation
   │   └── Common.jsx                - Reusable components
   ├── src/services/api.js           - API calls
   └── src/utils/helpers.js          - Utility functions

✅ Backend (server/)
   ├── app.js                        - Main server
   ├── package.json                  - Dependencies
   ├── .env                          - Environment vars
   ├── config/db.js                  - MongoDB setup
   ├── models/
   │   ├── Student.js
   │   ├── Marks.js
   │   ├── Attendance.js
   │   └── Assignment.js
   ├── controllers/
   │   ├── studentController.js      - Student CRUD
   │   └── performanceController.js  - Performance logic
   └── routes/
       ├── students.js               - Student routes
       └── performance.js            - Performance routes

✅ ML Service (ml-service/)
   ├── app.py                        - FastAPI server
   ├── train_model.py                - Model training
   ├── requirements.txt              - Python packages
   ├── models/                       - Saved models
   │   ├── score_model.joblib
   │   ├── risk_model.joblib
   │   └── scaler.joblib
   └── .gitignore

✅ Root Files
   ├── README.md                     - Full documentation
   ├── SETUP_GUIDE.md               - Installation guide
   ├── API_DOCS.md                   - API reference
   ├── .env.example                  - Environment template
   └── QUICK_REFERENCE.md            - This file
```

---

## 📊 API Quick Guide

### Students
```
POST   /api/students              - Add student
GET    /api/students              - List all
GET    /api/students/:id          - Get one
DELETE /api/students/:id          - Remove
```

### Performance
```
POST   /api/performance/marks         - Add marks
POST   /api/performance/attendance    - Add attendance
POST   /api/performance/assignment    - Add assignment
GET    /api/performance/:id          - Get data
POST   /api/performance/:id/predict   - Get prediction
```

### ML Service
```
GET    /health                    - Status check
POST   /predict                   - Get prediction
```

---

## 🎨 Color Scheme

| Name | Color | Usage |
|------|-------|-------|
| Sky Blue | #38BDF8 | Primary buttons, accents |
| Light Blue | #E0F2FE | Backgrounds, light elements |
| Indigo | #6366F1 | Gradient text |
| Success | #22C55E | Good/positive indicators |
| Warning | #FACC15 | Warnings/caution |
| Danger | #EF4444 | Errors/critical |

---

## 🧪 Test Flow

1. **Add Student** (Students tab)
   - Name: John Doe
   - Roll: 001
   - Class: 10A

2. **Add Data** (Various tabs)
   - Marks: Math 85, Science 90
   - Attendance: 100 days, 95 attended
   - Assignment: 88 score

3. **View Dashboard** (Home)
   - See charts update
   - Stats show correct values

4. **Get Prediction** (Profile)
   - Click "Predict Score"
   - See AI output
   - Read recommendations

---

## 🔧 Common Commands

### Install Dependencies
```bash
# Client
cd client && npm install

# Server
cd server && npm install

# ML Service
cd ml-service && pip install -r requirements.txt
```

### Database Reset
```bash
mongosh
use student_performance
db.dropDatabase()
```

### Clear Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
```

### Kill Port
```bash
# Windows
netstat -ano | findstr :PORT
taskkill /PID PID /F

# macOS/Linux
lsof -i :PORT
kill -9 PID
```

---

## 🐛 Quick Fixes

| Problem | Solution |
|---------|----------|
| MongoDB error | `mongod` or check connection string |
| Port in use | Kill process on that port |
| npm install fails | `npm cache clean --force` |
| Models not loading | Run `python train_model.py` |
| API 404 | Check backend is running on :5000 |
| No charts | Ensure data exists before viewing |

---

## 📈 Features Overview

### Dashboard 📊
- Real-time charts
- Performance stats
- Subject breakdown

### Student Management 👥
- Add/remove students
- Track marks
- Monitor attendance
- Record assignments

### AI Predictions 🤖
- Score prediction
- Risk assessment
- Recommendations
- Confidence metrics

### UI/UX ✨
- Responsive design
- Glassmorphism effects
- Smooth animations
- Mobile-friendly

---

## 🎓 Tech Version Requirements

| Tech | Version | Command |
|------|---------|---------|
| Node.js | 18+ | `node --version` |
| Python | 3.8+ | `python --version` |
| npm | 9+ | `npm --version` |
| MongoDB | Latest | `mongod --version` |
| Vite | 5.0+ | Check in client/package.json |
| React | 18.2+ | Check in client/package.json |
| Express | 4.18+ | Check in server/package.json |
| FastAPI | 0.104+ | Check in ml-service/requirements.txt |

---

## 🚀 Deployment Checklist

- [ ] Set NODE_ENV=production
- [ ] Update MONGO_URI for production DB
- [ ] Update ML_SERVICE_URL if hosted separately
- [ ] Build frontend: `npm run build`
- [ ] Test all endpoints
- [ ] Set up domain names
- [ ] Enable HTTPS
- [ ] Configure CORS for production domains
- [ ] Set up logging/monitoring

---

## 🔐 Security Reminders

- ✅ Validate all inputs
- ✅ Sanitize outputs
- ✅ Use environment variables for secrets
- ✅ Implement authentication (future)
- ✅ Use HTTPS in production
- ✅ Limit API rates (future)
- ✅ Don't expose error details to users

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Overview & architecture |
| SETUP_GUIDE.md | Step-by-step installation |
| API_DOCS.md | API reference & examples |
| QUICK_REFERENCE.md | This file - quick lookup |

---

## 💡 Pro Tips

1. Use Postman/Thunder Client for API testing
2. Browser DevTools (F12) for frontend debugging
3. Check server logs for backend issues
4. Use `npm run dev` for development mode
5. Keep terminal windows organized
6. Restart services if ports change
7. Check .env files are in correct folders
8. Read error messages carefully

---

## 🎉 You're Ready!

Your complete Student Performance System is now set up. 

**Next steps:**
1. Follow SETUP_GUIDE.md step by step
2. Test flow outlined above
3. Explore the code
4. Customize colors/themes
5. Deploy to production
6. Add more features!

**Questions?**
- Check README.md (detailed guide)
- Check API_DOCS.md (API reference)
- Check SETUP_GUIDE.md (installation)
- Verify all 3 services running

Happy building! 🚀✨
