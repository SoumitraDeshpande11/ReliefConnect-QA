# ReliefConnect Frontend Documentation

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Project Structure](#project-structure)
3. [Core Technologies](#core-technologies)
4. [Authentication System](#authentication-system)
5. [Routing & Navigation](#routing--navigation)
6. [Component Architecture](#component-architecture)
7. [State Management](#state-management)
8. [API Integration](#api-integration)
9. [Styling Approach](#styling-approach)
10. [Map Implementation](#map-implementation)
11. [Role-Based UI](#role-based-ui)

---

## Architecture Overview

### Tech Stack
- **React 18**: Modern functional components with hooks
- **React Router v6**: Client-side routing
- **Axios**: HTTP client for API calls
- **React-Leaflet**: Interactive maps
- **Context API**: Global state management
- **Plain CSS**: Custom styling without frameworks

### Why These Choices?

**React**: Component-based architecture makes it easy to build reusable UI elements. Exam-friendly and widely adopted.

**Context API over Redux**: Simpler state management for this scale. Redux would be overkill for 4 user roles and basic state needs.

**Axios over Fetch**: Automatic JSON transformation, interceptors for auth tokens, better error handling.

**Plain CSS over Tailwind**: Requirement specified no Tailwind. Also helps demonstrate CSS fundamentals for exam evaluation.

---

## Project Structure

```
frontend/src/
├── components/              # Reusable components
│   ├── Navbar.js           # Navigation bar (role-aware)
│   ├── ProtectedRoute.js   # Route guard HOC
│   ├── AlertBanner.js      # Emergency alert display
│   └── dashboards/         # Role-specific dashboards
│       ├── VolunteerDashboard.js
│       ├── NGODashboard.js
│       ├── AdminDashboard.js
│       └── DonorDashboard.js
├── pages/                  # Full page components
│   ├── LandingPage.js      # Public homepage
│   ├── Login.js            # Authentication
│   ├── Register.js         # User registration
│   ├── Dashboard.js        # Role router
│   ├── MapPage.js          # Interactive map
│   ├── NeedsPage.js        # Browse all needs
│   └── AlertsPage.js       # View all alerts
├── context/                # Global state
│   └── AuthContext.js      # Authentication state
├── services/               # API layer
│   └── api.js              # Axios instance + interceptors
├── App.js                  # Main app component
├── index.js                # React DOM entry point
└── index.css               # Global styles
```

---

## Core Technologies

### 1. React Functional Components

**Why Functional over Class Components?**
- Modern React standard (since hooks in v16.8)
- Less boilerplate code
- Easier to understand and test
- Better performance with hooks

**Example Pattern:**
```javascript
import React, { useState, useEffect } from 'react';

const MyComponent = () => {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    // Component mount logic
    fetchData();
  }, []);
  
  return <div>{/* JSX */}</div>;
};
```

### 2. React Hooks Used

**useState**: Local component state
```javascript
const [loading, setLoading] = useState(true);
const [needs, setNeeds] = useState([]);
```

**useEffect**: Side effects (API calls, subscriptions)
```javascript
useEffect(() => {
  fetchData();
}, []); // Empty dependency = runs once on mount
```

**useContext**: Access global state
```javascript
const { user, logout } = useAuth();
```

**useNavigate**: Programmatic navigation
```javascript
const navigate = useNavigate();
navigate('/dashboard');
```

---

## Authentication System

### Implementation: `context/AuthContext.js`

**Why Context API?**
- Authentication state needs to be accessible everywhere
- Avoids prop drilling through multiple component levels
- Simpler than Redux for this use case

**Key Features:**

#### 1. State Management
```javascript
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
```
- `user`: Stores logged-in user data (name, email, role, token)
- `loading`: Prevents rendering before auth state is determined

#### 2. Persistent Sessions
```javascript
useEffect(() => {
  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  
  if (storedUser && token) {
    setUser(JSON.parse(storedUser));
  }
  setLoading(false);
}, []);
```
- Checks localStorage on app load
- Restores user session automatically
- Sets loading to false after check

#### 3. Login Function
```javascript
const login = async (email, password) => {
  try {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data));
    setUser(data);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Login failed'
    };
  }
};
```
- Calls backend API
- Stores token and user in localStorage
- Updates context state
- Returns success/error for UI feedback

#### 4. Register Function
Similar to login but calls `/auth/register` endpoint

#### 5. Logout Function
```javascript
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setUser(null);
  window.location.href = '/login';
};
```
- Clears all stored auth data
- Resets state
- Redirects to login

### Using Auth Context

**In Components:**
```javascript
import { useAuth } from '../context/AuthContext';

const MyComponent = () => {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user.name}!</p>
      ) : (
        <button onClick={() => login(email, password)}>Login</button>
      )}
    </div>
  );
};
```

---

## Routing & Navigation

### React Router v6 Implementation

**File: `App.js`**

#### Route Configuration
```javascript
<Router>
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    } />
    {/* More protected routes... */}
  </Routes>
</Router>
```

#### Protected Routes Pattern

**File: `components/ProtectedRoute.js`**

```javascript
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};
```

**How It Works:**
1. Wraps any route that requires authentication
2. Checks if user is logged in
3. Optionally checks user role
4. Redirects unauthorized users
5. Renders children if authorized

**Usage:**
```javascript
<Route path="/admin-only" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminPage />
  </ProtectedRoute>
} />
```

#### Conditional Navbar Rendering
```javascript
{isAuthenticated && <Navbar />}
```
- Navbar only shows for logged-in users
- Public pages (landing, login, register) have no navbar

---

## Component Architecture

### Page Components vs Reusable Components

**Page Components** (`pages/`):
- Full-page views
- Handle routing
- Fetch their own data
- Example: `MapPage.js`, `Dashboard.js`

**Reusable Components** (`components/`):
- Smaller, focused pieces
- Receive props
- Can be used across multiple pages
- Example: `Navbar.js`, `AlertBanner.js`

### Component Patterns

#### 1. Container/Presentation Pattern

**Dashboard.js (Container)**
```javascript
const Dashboard = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const renderDashboard = () => {
    switch (user.role) {
      case 'volunteer': return <VolunteerDashboard />;
      case 'ngo': return <NGODashboard />;
      case 'admin': return <AdminDashboard />;
      case 'donor': return <DonorDashboard />;
    }
  };

  return (
    <div className="container">
      {alerts.length > 0 && <AlertBanner alerts={alerts} />}
      {renderDashboard()}
    </div>
  );
};
```

**Why This Pattern?**
- Separates data fetching from presentation
- Dashboard fetches alerts (data)
- Role-specific dashboards handle presentation
- Easy to test and maintain

#### 2. Form Handling Pattern

**NGODashboard.js - Post Need Form**
```javascript
const [formData, setFormData] = useState({
  title: '',
  description: '',
  type: 'food',
  // ... more fields
});

const handleChange = (e) => {
  const { name, value } = e.target;
  if (name.startsWith('location.')) {
    const field = name.split('.')[1];
    setFormData({
      ...formData,
      location: { ...formData.location, [field]: value }
    });
  } else {
    setFormData({ ...formData, [name]: value });
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();
  // API call
};
```

**Key Concepts:**
- Single state object for all form fields
- Generic change handler
- Nested object handling (location.lat, location.lng)
- Prevents page reload with `e.preventDefault()`

#### 3. Conditional Rendering Pattern

**AdminDashboard.js - Show/Hide Alert Form**
```javascript
const [showAlertForm, setShowAlertForm] = useState(false);

return (
  <>
    <button onClick={() => setShowAlertForm(!showAlertForm)}>
      {showAlertForm ? 'Cancel' : '🚨 Post Alert'}
    </button>
    
    {showAlertForm && (
      <div className="card">
        {/* Alert form */}
      </div>
    )}
  </>
);
```

**Why Boolean State for UI?**
- Simple toggle logic
- Clean conditional rendering
- Better UX than always showing forms

---

## State Management

### Local State (useState)

**When to Use:**
- Component-specific data
- Form inputs
- UI toggles (show/hide)
- Loading states

**Example:**
```javascript
const [loading, setLoading] = useState(true);
const [needs, setNeeds] = useState([]);
const [filter, setFilter] = useState('all');
```

### Global State (Context API)

**When to Use:**
- Data needed across many components
- User authentication
- Theme settings
- App-wide configuration

**Example: AuthContext**
```javascript
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const value = { user, login, logout, register };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

**Why This Pattern?**
1. `createContext()` creates the context
2. `AuthProvider` wraps the app
3. Custom hook `useAuth()` for easy access
4. No prop drilling needed

### Data Flow

```
API Response → Component State → UI
     ↓
localStorage (persistence)
```

**Example Flow:**
1. User logs in
2. API returns user data + token
3. Store in Context state
4. Store in localStorage (persistence)
5. All components access via useAuth()
6. On page refresh, read from localStorage

---

## API Integration

### Axios Setup: `services/api.js`

#### Base Configuration
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});
```

**Why Axios Instance?**
- DRY principle: Configure once, use everywhere
- Consistent base URL
- Shared headers
- Interceptors for all requests

#### Request Interceptor (Auth Token)
```javascript
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
```

**How It Works:**
1. Before EVERY request
2. Get token from localStorage
3. Add to Authorization header
4. Backend verifies token

**Benefits:**
- No manual token management in components
- Automatic auth for all API calls
- Single source of truth (localStorage)

#### Response Interceptor (Error Handling)
```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

**Why This Matters:**
- Handles expired/invalid tokens globally
- Auto-logout on 401 errors
- Prevents broken auth states
- Better UX

### Using the API

**In Components:**
```javascript
import api from '../services/api';

// GET request
const fetchNeeds = async () => {
  const { data } = await api.get('/needs');
  setNeeds(data);
};

// POST request
const createNeed = async () => {
  await api.post('/needs', formData);
};

// PUT request
const updateNeed = async (id) => {
  await api.put(`/needs/${id}`, { status: 'approved' });
};

// DELETE request
const deleteNeed = async (id) => {
  await api.delete(`/needs/${id}`);
};
```

**Error Handling Pattern:**
```javascript
try {
  const { data } = await api.get('/needs');
  setNeeds(data);
} catch (error) {
  console.error('Error:', error);
  alert(error.response?.data?.message || 'Something went wrong');
} finally {
  setLoading(false);
}
```

---

## Styling Approach

### Plain CSS Architecture

**Why No CSS Framework?**
- Exam requirement (no Tailwind)
- Demonstrates CSS fundamentals
- Full control over styling
- Smaller bundle size

### Global Styles: `index.css`

#### CSS Reset
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```
- Removes browser defaults
- Consistent box-sizing

#### Theme Colors
```css
body {
  background-color: #F5F5DC; /* Creme */
  color: #333;
}
```

#### Utility Classes
```css
.btn-primary {
  background-color: #d32f2f;
  color: white;
}

.badge-critical {
  background-color: #d32f2f;
  color: white;
}
```

**Benefits:**
- Reusable across components
- Consistent design system
- Easy to maintain

### Component-Specific CSS

**Pattern: Component.js + Component.css**

```javascript
// Navbar.js
import './Navbar.css';

const Navbar = () => {
  return <nav className="navbar">...</nav>;
};
```

**Navbar.css:**
```css
.navbar {
  background-color: #c62828;
  padding: 15px 0;
}

.navbar-link {
  color: white;
  text-decoration: none;
}
```

**Scoping Strategy:**
- Use unique class prefixes (navbar-, card-, etc.)
- Nest selectors when needed
- Avoid generic class names

### Responsive Design

**Mobile-First Approach:**
```css
/* Default: Mobile */
.grid {
  grid-template-columns: 1fr;
}

/* Tablet and up */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### CSS Grid for Layouts

**Needs Grid:**
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}
```

**Why Grid?**
- Automatic responsive columns
- Equal height cards
- Clean, modern layouts

---

## Map Implementation

### React-Leaflet Integration

**Why Leaflet?**
- Free and open-source
- No API keys required
- Lightweight
- Great React integration

### MapPage.js Structure

#### 1. Setup
```javascript
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
```

#### 2. Fix Marker Icons
```javascript
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});
```

**Why This Fix?**
- Webpack breaks default icon paths
- Must manually configure icon URLs
- Common Leaflet + React issue

#### 3. Map Component
```javascript
<MapContainer 
  center={[20.5937, 78.9629]}  // India center
  zoom={5} 
  style={{ height: '100%', width: '100%' }}
>
  <TileLayer
    attribution='OpenStreetMap'
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  />
  
  {needs.map((need) => (
    <Marker 
      key={need._id} 
      position={[need.location.lat, need.location.lng]}
    >
      <Popup>
        <h3>{need.title}</h3>
        <p>{need.location.address}</p>
      </Popup>
    </Marker>
  ))}
</MapContainer>
```

**Key Concepts:**
- `center`: Initial map center [lat, lng]
- `zoom`: Zoom level (1=world, 18=building)
- `TileLayer`: Map tiles from OpenStreetMap
- `Marker`: Pin on map
- `Popup`: Info window on marker click

#### 4. Filter Implementation
```javascript
const [filter, setFilter] = useState('all');

const filteredNeeds = needs.filter(need => 
  filter === 'all' || need.type === filter
);
```

**UI:**
```javascript
<select value={filter} onChange={(e) => setFilter(e.target.value)}>
  <option value="all">All Types</option>
  <option value="food">Food</option>
  <option value="medicine">Medicine</option>
</select>
```

---

## Role-Based UI

### Dashboard Routing Pattern

**Dashboard.js:**
```javascript
const renderDashboard = () => {
  switch (user.role) {
    case 'volunteer':
      return <VolunteerDashboard />;
    case 'ngo':
      return <NGODashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'donor':
      return <DonorDashboard />;
    default:
      return <div>Unknown role</div>;
  }
};
```

**Benefits:**
- Single `/dashboard` route
- Role-aware rendering
- Easy to add new roles
- Centralized logic

### Role-Specific Features

#### Volunteer Dashboard
- View profile with skills and availability
- Update availability status (available/busy/unavailable)
- See needs requesting volunteers
- Three-button availability toggle

#### NGO Dashboard
- Post new needs with form
- View own posted needs
- See approval status (pending/approved/rejected)
- Edit/delete own needs

#### Admin Dashboard
- Statistics cards (total needs, donations, alerts)
- Approve/reject pending needs
- Post emergency alerts
- Full system visibility

#### Donor Dashboard
- Browse all approved needs
- Donate money or items
- View donation history
- Track donation status

### Conditional Features in Navbar

```javascript
<Link to="/dashboard">Dashboard</Link>
<Link to="/map">Relief Map</Link>
<Link to="/needs">All Needs</Link>
<Link to="/alerts">Alerts</Link>
```

**All roles see:**
- Dashboard (different content per role)
- Map (visual overview)
- Needs (filtered by role)
- Alerts (emergency info)

---

## Key React Concepts Demonstrated

### 1. Component Lifecycle
```javascript
useEffect(() => {
  // ComponentDidMount equivalent
  fetchData();
  
  return () => {
    // ComponentWillUnmount equivalent
    cleanup();
  };
}, []); // Empty array = run once
```

### 2. Props vs State

**Props (Immutable, Passed Down):**
```javascript
<AlertBanner alerts={alerts} />
```

**State (Mutable, Component-Owned):**
```javascript
const [alerts, setAlerts] = useState([]);
```

### 3. Controlled Components
```javascript
<input
  value={formData.title}
  onChange={(e) => setFormData({...formData, title: e.target.value})}
/>
```
- React controls input value
- Single source of truth (state)
- Easy validation

### 4. Array Rendering
```javascript
{needs.map((need) => (
  <div key={need._id}>
    <h3>{need.title}</h3>
  </div>
))}
```
- Always include `key` prop
- Use unique IDs (not array index)

### 5. Async/Await Pattern
```javascript
const fetchData = async () => {
  try {
    const { data } = await api.get('/needs');
    setNeeds(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
```

---

## Performance Considerations

### 1. Lazy Loading (Future Enhancement)
```javascript
const MapPage = React.lazy(() => import('./pages/MapPage'));

<Suspense fallback={<div>Loading...</div>}>
  <MapPage />
</Suspense>
```

### 2. Memoization (Future Enhancement)
```javascript
const filteredNeeds = useMemo(
  () => needs.filter(need => need.type === filter),
  [needs, filter]
);
```

### 3. Dependency Arrays
```javascript
useEffect(() => {
  fetchNeeds();
}, [filter]); // Re-run when filter changes
```

---

## Best Practices Implemented

✅ **Functional components** over class components  
✅ **Hooks** for state and lifecycle  
✅ **Context API** for global state  
✅ **Protected routes** for security  
✅ **Interceptors** for auth automation  
✅ **Error handling** with try-catch  
✅ **Loading states** for better UX  
✅ **Responsive design** with CSS Grid  
✅ **Semantic HTML** for accessibility  
✅ **Consistent naming** conventions  
✅ **Component separation** (container/presentation)  

---

## Common React Patterns Used

1. **Higher-Order Component (HOC)**: ProtectedRoute
2. **Custom Hooks**: useAuth
3. **Render Props**: Not used (Context preferred)
4. **Compound Components**: Not used (kept simple)
5. **Container/Presentation**: Dashboard pattern

---

## Testing Strategy (For Future)

### Unit Tests
- Component rendering
- State updates
- Form submissions

### Integration Tests
- Login flow
- Need posting flow
- Donation flow

### E2E Tests
- Full user journeys
- Role-specific workflows

---

## Deployment Checklist

1. ✅ Environment variables via `.env`
2. ✅ Build command: `npm run build`
3. ✅ Production API URL configured
4. ⚠️ Error boundaries (not implemented)
5. ⚠️ Service worker (not implemented)

---

## Exam Key Points

### React Fundamentals
- JSX syntax and component structure
- Props and state management
- Component lifecycle with useEffect
- Event handling
- Conditional rendering
- List rendering with keys

### Advanced Concepts
- Context API for global state
- Custom hooks (useAuth)
- Protected routes
- HTTP interceptors
- Form handling patterns
- Role-based rendering

### Best Practices
- Component organization
- File structure
- Error handling
- Loading states
- Responsive design
- Code reusability

---

This frontend demonstrates modern React development practices suitable for production applications while maintaining simplicity for exam evaluation.
