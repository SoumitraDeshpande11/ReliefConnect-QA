# 🆘 ReliefConnect - Disaster Relief Coordination Platform

A comprehensive MERN stack platform for coordinating disaster relief efforts, connecting volunteers, NGOs, donors, and administrators.

## 🧪 Testing

| What | Where |
|---|---|
| 6 critical scenarios, Selenium + Java + Page Object Model | [`selenium-tests/`](selenium-tests) |
| 1 scenario, Cypress | [`cypress-tests/`](cypress-tests) |
| 3 load tests, JMeter | [`jmeter-tests/`](jmeter-tests) |
| Extent report, screenshots, log file, JMeter dashboards | [`reports/`](reports) |
| Defect report | [`docs/Defect-Report.md`](docs/Defect-Report.md) |
| Traceability matrix | [`docs/Traceability-Matrix.md`](docs/Traceability-Matrix.md) |
| Full test report (PDF) | [`docs/Test-Report.pdf`](docs/Test-Report.pdf) |
| Jenkins pipeline | [`Jenkinsfile`](Jenkinsfile) |

**You need:** Node 20.19+, JDK 21, Maven, JMeter and Chrome. On a Mac: `brew install openjdk@21 maven jmeter`.
MongoDB is not needed, the tests start a temporary one.

```bash
node scripts/with-app.js mvn -f selenium-tests/pom.xml test      # Selenium
node scripts/with-app.js ./jmeter-tests/run.sh                   # JMeter

npm ci --prefix cypress-tests                                    # Cypress, first time only
node scripts/with-app.js npm test --prefix cypress-tests         # Cypress
```

`with-app.js` starts the app with fresh sample data, runs the command after it, then stops the app.
To watch the browser while Selenium runs, add `-Dheadless=false` to the first command.

**Jenkins:** install the HTML Publisher plugin, create a Pipeline job, choose "Pipeline script from SCM" and enter this repo's URL with branch `main`.
If the Extent report looks plain inside Jenkins, run `System.setProperty("hudson.model.DirectoryBrowserSupport.CSP", "")` in Manage Jenkins > Script Console and build again.

## 📋 Features

### Core Functionality
- **Volunteer Management**: Volunteers can register skills, update availability, and find relief opportunities
- **NGO Operations**: NGOs post relief needs (food, medicine, shelter) with location tracking
- **Donor Platform**: Donors contribute funds or items to specific relief needs
- **Admin Control**: Admins verify posts, coordinate logistics, and manage emergency alerts
- **Interactive Map**: Real-time visualization of affected areas and relief camps using React-Leaflet
- **Emergency Alerts**: Broadcast critical updates to all users

### Role-Based Dashboards
- **Volunteer Dashboard**: Profile management, availability status, volunteer requests
- **NGO Dashboard**: Post needs, track posted needs and their status
- **Admin Dashboard**: Approve/reject needs, post alerts, view statistics
- **Donor Dashboard**: Browse needs, make donations, track donation history

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router v6
- React-Leaflet for maps
- Axios for API calls
- Plain CSS (no Tailwind)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Express Validator

## 📁 Project Structure

```
ReliefConnect/
├── backend/
│   ├── models/          # MongoDB schemas
│   │   ├── User.js
│   │   ├── Need.js
│   │   ├── Donation.js
│   │   └── Alert.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── needs.js
│   │   ├── donations.js
│   │   └── alerts.js
│   ├── middleware/      # Auth middleware
│   │   └── auth.js
│   ├── utils/           # Utilities
│   │   └── seed.js      # Sample disaster data
│   ├── server.js        # Entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProtectedRoute.js
│   │   │   ├── AlertBanner.js
│   │   │   └── dashboards/
│   │   │       ├── VolunteerDashboard.js
│   │   │       ├── NGODashboard.js
│   │   │       ├── AdminDashboard.js
│   │   │       └── DonorDashboard.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── MapPage.js
│   │   │   ├── NeedsPage.js
│   │   │   └── AlertsPage.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

**1. Clone the repository**
```bash
cd ReliefConnect
```

**2. Setup Backend**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/reliefconnect
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

**3. Setup Frontend**
```bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Running the Application

**1. Start MongoDB**
```bash
# If using local MongoDB
mongod
```

**2. Seed Sample Data (Optional but Recommended)**
```bash
cd backend
npm run seed
```

This creates sample data for a Kerala flood scenario with:
- 1 Admin
- 3 Volunteers
- 2 NGOs
- 2 Donors
- 6 Relief Needs
- 4 Sample Donations
- 3 Emergency Alerts

**3. Start Backend Server**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**4. Start Frontend (in new terminal)**
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

## 👤 Demo Credentials

After running the seed script:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@reliefconnect.com | admin123 |
| Volunteer | rajesh@example.com | volunteer123 |
| NGO | redcross@example.com | ngo123 |
| Donor | suresh@example.com | donor123 |

## 📡 API Endpoints

See [API_DOCS.md](API_DOCS.md) for complete API documentation.

## 🎨 UI Design

- **Background Color**: Creme (#F5F5DC) for a calm, accessible interface
- **Color Scheme**:
  - Primary: Red (#c62828) - Emergency/Action
  - Secondary: Blue (#1976d2) - Information
  - Success: Green (#388e3c) - Approved/Completed
  - Warning: Orange (#f57c00) - High Priority
- **Typography**: Segoe UI for clarity and readability
- **Responsive Design**: Mobile-friendly layout

## 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control (RBAC)
- 4 user roles: volunteer, ngo, admin, donor
- Protected routes with middleware
- Token expiry: 30 days

## 🗺️ Map Features

- OpenStreetMap integration via React-Leaflet
- Markers for each relief need with location
- Color-coded urgency levels
- Popup information on marker click
- Filter by need type

## 📊 Database Schema

**Users Collection**
- role, name, email, password (hashed)
- skills (volunteers), organizationName (NGOs)
- location, phone, availability

**Needs Collection**
- title, description, type, quantity, urgency
- location (address, lat, lng)
- status (pending/approved/rejected/fulfilled)
- postedBy, approvedBy

**Donations Collection**
- donor, need (references)
- donationType (money/item)
- amount, itemType, quantity
- status (pledged/delivered/cancelled)

**Alerts Collection**
- title, message, severity
- location, active status
- createdBy (admin)

## 🔄 Workflow

1. **NGO** posts a relief need with location
2. **Admin** reviews and approves/rejects the need
3. Approved needs appear on map and needs list
4. **Donors** browse needs and make donations
5. **Volunteers** see requests for volunteer help
6. **Admin** posts emergency alerts visible to all
7. Real-time updates via manual refresh

## 🧪 Testing Workflow

1. Login as Admin → Approve pending needs → Post an alert
2. Login as NGO → Post a new need → View your posted needs
3. Login as Donor → Browse needs → Make a donation
4. Login as Volunteer → Update availability → View volunteer requests
5. View Map → See all needs with markers
6. Check Alerts page → View all emergency updates

## 📝 Exam Deliverables Checklist

✅ Relief platform (frontend + backend)  
✅ API documentation  
✅ GitHub-ready repository structure  
✅ Sample disaster scenario dataset (Kerala floods)  
✅ All requirements implemented:
   - Volunteer registration with skills
   - NGO posting needs (food/medicine/shelter)
   - Donor contributions
   - Real-time map
   - Admin verification
   - Emergency alerts

## 🐛 Troubleshooting

**MongoDB connection error:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

**CORS errors:**
- Verify `REACT_APP_API_URL` in frontend `.env`
- Backend CORS is configured for all origins

**Map not loading:**
- Check internet connection (loads tiles from OpenStreetMap)
- Verify Leaflet CSS is imported

**Auth errors:**
- Clear localStorage and re-login
- Check JWT_SECRET is set in backend `.env`

## 🤝 Contributing

This is an exam project. For your own implementation:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

ISC License - Open for educational purposes

## 👨‍💻 Author

B.Tech CSE 24-28 - React JS + Node JS Exam Project

## 🙏 Acknowledgments

- OpenStreetMap for map tiles
- React-Leaflet for map integration
- Sample disaster scenario based on Kerala floods awareness

---

**Note**: This is a simplified implementation for exam purposes. For production use, add:
- WebSocket for real-time updates
- Payment gateway integration
- Advanced logistics coordination
- Mobile app version
- SMS/Email notifications
- Image uploads for needs verification
