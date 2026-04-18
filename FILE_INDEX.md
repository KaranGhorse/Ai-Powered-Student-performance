# 📚 Project File Index & Quick Navigation

## 🗂️ Directory Structure

```
root/
├── CLIENT/                        [React + Vite + Tailwind]
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Common.jsx       ◄─ Reusable UI components
│   │   │   └── Navbar.jsx       ◄─ Navigation & Sidebar
│   │   ├── 📁 pages/
│   │   │   ├── Dashboard.jsx    ◄─ Main dashboard with charts
│   │   │   ├── StudentProfile.jsx ◄─ CRUD & data entry
│   │   │   ├── Predictions.jsx  ◄─ AI predictions & recommendations
│   │   │   └── NotFound.jsx     ◄─ 404 page
│   │   ├── 📁 services/
│   │   │   └── api.js           ◄─ Backend API integration
│   │   ├── 📁 utils/
│   │   │   └── helpers.js       ◄─ Utility functions
│   │   ├── App.jsx              ◄─ Main app with routes
│   │   ├── main.jsx             ◄─ React entry point
│   │   └── index.css            ◄─ Global styles & animations
│   ├── index.html               ◄─ HTML template
│   ├── package.json             ◄─ Dependencies & scripts
│   ├── vite.config.js           ◄─ Vite build config
│   ├── tailwind.config.js       ◄─ Tailwind theme config
│   ├── postcss.config.js        ◄─ PostCSS plugins
│   └── .gitignore
│
├── SERVER/                        [Express + MongoDB]
│   ├── 📁 controllers/
│   │   ├── studentController.js ◄─ Student CRUD operations
│   │   └── performanceController.js ◄─ Performance & ML logic
│   ├── 📁 models/
│   │   ├── Student.js           ◄─ Student schema
│   │   ├── Marks.js             ◄─ Marks schema
│   │   ├── Attendance.js        ◄─ Attendance schema
│   │   └── Assignment.js        ◄─ Assignment schema
│   ├── 📁 routes/
│   │   ├── students.js          ◄─ Student endpoints
│   │   └── performance.js       ◄─ Performance endpoints
│   ├── 📁 config/
│   │   └── db.js                ◄─ MongoDB connection
│   ├── app.js                   ◄─ Express server setup
│   ├── package.json             ◄─ Dependencies & scripts
│   ├── .env                     ◄─ Environment variables
│   └── .gitignore
│
├── ML-SERVICE/                    [FastAPI + scikit-learn]
│   ├── app.py                   ◄─ FastAPI server
│   ├── train_model.py           ◄─ Model training script
│   ├── 📁 models/               ◄─ Saved models directory
│   ├── requirements.txt         ◄─ Python dependencies
│   └── .gitignore
│
├── DOCUMENTATION/                 [Project Guides]
│   ├── README.md                ◄─ Complete documentation
│   ├── SETUP_GUIDE.md           ◄─ Installation steps
│   ├── API_DOCS.md              ◄─ API reference
│   ├── QUICK_REFERENCE.md       ◄─ Quick lookup guide
│   ├── PROJECT_CHECKLIST.md     ◄─ Completion status
│   └── FILE_INDEX.md            ◄─ This file
│
├── .env.example                 ◄─ Environment template
└── .gitignore
```

---

## 🎯 File Purposes Quick Reference

### Frontend Files (client/src/)

| File | Purpose | Key Features |
|------|---------|--------------|
| **App.jsx** | Main routing component | React Router, page links |
| **main.jsx** | App entry point | ReactDOM render |
| **Dashboard.jsx** | Home page | Charts, stats, perfomance |
| **StudentProfile.jsx** | Student management | Add/delete, forms |
| **Predictions.jsx** | AI predictions | ML integration, recommendations |
| **Navbar.jsx** | Navigation | Header, sidebar, menu |
| **Common.jsx** | Reusable components | Buttons, cards, alerts |
| **api.js** | API integration | Axios instances |
| **helpers.js** | Utilities | Formatters, calculators |
| **index.css** | Global styles | Custom CSS classes |

### Backend Files (server/)

| File | Purpose | Key Features |
|------|---------|--------------|
| **app.js** | Server setup | Express, middleware, routes |
| **db.js** | Database connection | MongoDB, Mongoose |
| **Student.js** | Student model | Schema, validation |
| **Marks.js** | Marks model | Student performance |
| **Attendance.js** | Attendance model | Attendance tracking |
| **Assignment.js** | Assignment model | Assignment scores |
| **studentController.js** | Student logic | CRUD operations |
| **performanceController.js** | Performance logic | Prediction, aggregation |
| **students.js** | Student routes | GET, POST, DELETE |
| **performance.js** | Performance routes | Marks, attendance, predict |

### ML Service Files (ml-service/)

| File | Purpose | Key Features |
|------|---------|--------------|
| **app.py** | FastAPI server | REST API, predict endpoint |
| **train_model.py** | Model training | Data generation, training |
| **requirements.txt** | Dependencies | Python packages |
| **models/** | Model storage | Saved models directory |

### Configuration Files

| File | Purpose | Contains |
|------|---------|----------|
| **package.json** (client) | Client config | Dependencies, scripts, metadata |
| **package.json** (server) | Server config | Dependencies, scripts, dev tools |
| **vite.config.js** | Build config | Vite settings, proxy |
| **tailwind.config.js** | Style config | Colors, themes, extensions |
| **postcss.config.js** | CSS processing | Tailwind, autoprefixer |
| **requirements.txt** | Python packages | FastAPI, scikit-learn, pandas |
| **.env** | Environment vars | MONGO_URI, PORT, API URL |
| **.gitignore** | Git ignore rules | node_modules, .env, pycache |

### Documentation Files

| File | Purpose | Audience |
|------|---------|----------|
| **README.md** | Project overview | Everyone |
| **SETUP_GUIDE.md** | Installation steps | First-time setup |
| **API_DOCS.md** | API reference | Developers |
| **QUICK_REFERENCE.md** | Quick lookup | Quick answers |
| **PROJECT_CHECKLIST.md** | Completion status | Project review |

---

## 🔍 File Locations by Feature

### Student Management
- `server/controllers/studentController.js` - Add/delete/get students
- `server/models/Student.js` - Student data structure
- `server/routes/students.js` - Student API routes
- `client/pages/StudentProfile.jsx` - UI for student management

### Performance Tracking
- `server/controllers/performanceController.js` - Performance logic
- `server/models/Marks.js` - Marks data
- `server/models/Attendance.js` - Attendance data
- `server/models/Assignment.js` - Assignment data
- `server/routes/performance.js` - Performance API
- `client/pages/Dashboard.jsx` - Performance display

### AI Predictions
- `ml-service/app.py` - Prediction API
- `ml-service/train_model.py` - Model training
- `server/controllers/performanceController.js` - API integration
- `client/pages/Predictions.jsx` - UI for predictions

### UI Components
- `client/src/components/Navbar.jsx` - Navigation
- `client/src/components/Common.jsx` - Reusable components
- `client/src/index.css` - Styling

### API Integration
- `client/src/services/api.js` - API client
- `client/src/utils/helpers.js` - Helper functions

---

## 🚀 Where to Make Changes

### To Change Colors
→ `client/tailwind.config.js` (colors section)
→ `client/src/index.css` (CSS variables)

### To Add New Student Form Field
→ `server/models/Student.js` (schema)
→ `server/controllers/studentController.js` (validation)
→ `client/pages/StudentProfile.jsx` (form input)

### To Add New ML Feature
→ `ml-service/train_model.py` (feature engineering)
→ `ml-service/app.py` (new endpoint)
→ `server/controllers/performanceController.js` (integrate)
→ `client/pages/Predictions.jsx` (display)

### To Add New Page
→ Create `client/src/pages/NewPage.jsx`
→ Add route in `client/src/App.jsx`
→ Add link in `client/src/components/Navbar.jsx`

### To Add New API Endpoint
→ Create controller method
→ Create route in `server/routes/`
→ Import in `server/app.js`
→ Call from `client/src/services/api.js`

---

## 📊 File Statistics

### Frontend
- **Total Files**: ~30
- **Components**: 2
- **Pages**: 4
- **Services**: 1
- **Utils**: 1
- **Config**: 5
- **Assets**: index.html, index.css

### Backend
- **Total Files**: ~20
- **Models**: 4
- **Controllers**: 2
- **Routes**: 2
- **Config**: 1
- **Main**: app.js
- **Config Files**: 3

### ML Service
- **Total Files**: ~10
- **Python Files**: 2
- **Config**: 1
- **Dependencies**: requirements.txt

### Documentation
- **Total Files**: 6
- **Guides**: 5
- **Templates**: 1

---

## 🎯 Quick Navigation by Task

### "I want to..."

| Task | Go to File | Line |
|------|-----------|------|
| Add a new page | `client/src/App.jsx` | ~30 |
| Change button color | `client/tailwind.config.js` | colors |
| Add form field | `server/models/Student.js` | - |
| Create endpoint | `server/routes/` | new file |
| Add chart | `client/pages/Dashboard.jsx` | ~100 |
| Modify stylesheet | `client/src/index.css` | anywhere |
| Change database | `server/.env` | MONGO_URI |
| Update ML model | `ml-service/train_model.py` | - |
| Fix error | `server/app.js` | error handler |
| Add API call | `client/src/services/api.js` | - |

---

## 💾 Important Directories to Know

| Directory | What's Inside | Delete Safe? |
|-----------|---------------|--------------|
| `client/src/` | Source code | ❌ No |
| `client/node_modules/` | Dependencies | ✅ Yes (npm install to restore) |
| `server/models/` | Database schemas | ❌ No |
| `ml-service/models/` | Trained models | ⚠️ Maybe (auto-regenerated) |
| `.env` files | Secrets | ❌ No (are in .gitignore) |
| `dist/` | Built frontend | ✅ Yes (npm run build to restore) |
| `__pycache__/` | Python cache | ✅ Yes (auto-generated) |

---

## 🔑 Key Files to Read First

1. **README.md** - Project overview
2. **SETUP_GUIDE.md** - Installation steps
3. **app.js** (server) - Backend architecture
4. **App.jsx** (client) - Frontend routing
5. **app.py** (ml-service) - ML endpoints

---

## 🎓 File Reading Order for Learning

### For Frontend Developers
1. `client/src/App.jsx` - Routing
2. `client/src/pages/Dashboard.jsx` - Layout
3. `client/src/components/Common.jsx` - Components
4. `client/src/services/api.js` - API calls
5. `client/tailwind.config.js` - Styling

### For Backend Developers
1. `server/app.js` - Server setup
2. `server/config/db.js` - Database
3. `server/models/Student.js` - Schemas
4. `server/controllers/studentController.js` - Logic
5. `server/routes/students.js` - Endpoints

### For ML Engineers
1. `ml-service/app.py` - FastAPI setup
2. `ml-service/train_model.py` - Model training
3. `server/controllers/performanceController.js` - Integration

---

**Last Updated**: April 18, 2024
**Status**: ✅ Complete & Production-Ready
