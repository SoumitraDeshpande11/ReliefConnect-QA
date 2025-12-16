# ReliefConnect Backend Documentation

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Project Structure](#project-structure)
3. [Core Technologies](#core-technologies)
4. [Database Design](#database-design)
5. [Authentication & Authorization](#authentication--authorization)
6. [API Architecture](#api-architecture)
7. [Middleware Implementation](#middleware-implementation)
8. [Error Handling](#error-handling)
9. [Security Practices](#security-practices)
10. [Data Seeding](#data-seeding)

---

## Architecture Overview

### Tech Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM (Object Data Modeling) library
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **dotenv**: Environment variable management
- **express-validator**: Input validation

### Why This Stack?

**Node.js + Express**:
- JavaScript everywhere (same language as frontend)
- Non-blocking I/O for high concurrency
- Large ecosystem (npm)
- Easy to learn and deploy

**MongoDB**:
- Flexible schema (easy to add fields)
- JSON-like documents (natural for JavaScript)
- Embedded documents (location, donations in needs)
- Scales horizontally

**Mongoose**:
- Schema validation
- Middleware (pre/post hooks)
- Built-in type casting
- Query building

**JWT**:
- Stateless authentication
- Scalable (no server-side sessions)
- Works across domains
- Industry standard

---

## Project Structure

```
backend/
├── models/              # Mongoose schemas
│   ├── User.js         # User model with roles
│   ├── Need.js         # Relief needs
│   ├── Donation.js     # Donation tracking
│   └── Alert.js        # Emergency alerts
├── routes/             # Express route handlers
│   ├── auth.js        # Registration & login
│   ├── users.js       # User management
│   ├── needs.js       # CRUD for needs
│   ├── donations.js   # CRUD for donations
│   └── alerts.js      # CRUD for alerts
├── middleware/         # Custom middleware
│   └── auth.js        # JWT verification & RBAC
├── utils/             # Utility functions
│   └── seed.js        # Database seeding script
├── server.js          # Express app setup
├── package.json       # Dependencies
└── .env              # Environment variables
```

---

## Core Technologies

### 1. Express.js Fundamentals

**Application Setup:**
```javascript
const express = require('express');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Error handling
app.use((err, req, res, next) => {
  res.status(500).json({ message: 'Server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Key Concepts:**
- **Middleware**: Functions that execute before route handlers
- **Routes**: URL patterns mapped to handlers
- **Error handling**: Centralized error management
- **JSON parsing**: Automatic request body parsing

### 2. MongoDB with Mongoose

**Connection:**
```javascript
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => {
    console.error('Connection Error:', err);
    process.exit(1);
  });
```

**Why Connection Handling?**
- Fail fast if DB is unavailable
- Log clear error messages
- Exit gracefully on failure

---

## Database Design

### Schema Design Philosophy

**Embedded vs Referenced:**
- **Embedded**: location data (lat, lng, address) - always needed together
- **Referenced**: postedBy, approvedBy - separate entities that can be populated

### 1. User Model (`models/User.js`)

```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role: { 
    type: String, 
    enum: ['volunteer', 'ngo', 'admin', 'donor'],
    required: true 
  },
  skills: [{ type: String, trim: true }],
  availability: {
    type: String,
    enum: ['available', 'unavailable', 'busy'],
    default: 'available'
  },
  phone: { type: String, trim: true },
  location: {
    type: {
      address: String,
      lat: Number,
      lng: Number
    },
    _id: false,
    required: false
  },
  organizationName: { type: String, trim: true },
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
```

**Key Design Decisions:**

1. **Email Uniqueness**
   ```javascript
   unique: true
   ```
   - Prevents duplicate accounts
   - Creates MongoDB index automatically
   - Faster email lookups

2. **Enum Validation**
   ```javascript
   enum: ['volunteer', 'ngo', 'admin', 'donor']
   ```
   - Type safety at database level
   - Prevents invalid roles
   - Self-documenting code

3. **Role-Specific Fields**
   - `skills`: Only for volunteers
   - `organizationName`: Only for NGOs
   - Flexible schema allows this

4. **Location as Nested Object**
   ```javascript
   location: {
     type: { address: String, lat: Number, lng: Number },
     _id: false
   }
   ```
   - Prevents auto-generated _id for sub-document
   - Keeps data structure clean
   - Not indexed for geospatial (simple use case)

#### Password Hashing Middleware

```javascript
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
```

**How It Works:**
1. Runs **before** saving to database
2. Checks if password was modified
3. Hashes with bcrypt (10 rounds)
4. Replaces plaintext password
5. Proceeds with save

**Why Pre-Save Hook?**
- Automatic (can't forget to hash)
- Only hashes when password changes
- Centralized logic (DRY)

#### Password Comparison Method

```javascript
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
```

**Usage:**
```javascript
const user = await User.findOne({ email });
const isMatch = await user.comparePassword(password);
```

**Why Instance Method?**
- Clean syntax
- Encapsulates logic
- Easy to mock for testing

### 2. Need Model (`models/Need.js`)

```javascript
const needSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  type: {
    type: String,
    enum: ['food', 'medicine', 'shelter', 'clothing', 'volunteers', 'other'],
    required: true
  },
  quantity: { type: String, required: true },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  location: {
    address: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'fulfilled'],
    default: 'pending'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
```

**Key Features:**

1. **ObjectId References**
   ```javascript
   postedBy: {
     type: mongoose.Schema.Types.ObjectId,
     ref: 'User'
   }
   ```
   - Links to User collection
   - Enables population
   - Maintains referential integrity

2. **Status Workflow**
   ```
   pending → approved/rejected → fulfilled
   ```
   - NGO posts: status = pending
   - Admin approves: status = approved
   - Admin can set: status = fulfilled

3. **Location Required for Map**
   - Must have lat/lng for markers
   - Address for human readability

4. **Timestamps**
   - `createdAt`: When posted
   - `updatedAt`: When modified
   - Useful for sorting and tracking

### 3. Donation Model (`models/Donation.js`)

```javascript
const donationSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  need: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Need',
    required: true
  },
  donationType: {
    type: String,
    enum: ['money', 'item'],
    required: true
  },
  amount: { type: Number, min: 0 },
  itemType: { type: String, trim: true },
  quantity: { type: String, trim: true },
  message: { type: String, trim: true },
  status: {
    type: String,
    enum: ['pledged', 'delivered', 'cancelled'],
    default: 'pledged'
  },
  donatedAt: { type: Date, default: Date.now }
});
```

**Design Decisions:**

1. **Polymorphic Donation Type**
   - Can be money OR item
   - `amount` for money donations
   - `itemType` + `quantity` for items
   - Type field discriminates

2. **Linked to Both User and Need**
   - Tracks who donated
   - Tracks what they donated to
   - Enables donation history
   - Enables need tracking

3. **Status Tracking**
   - `pledged`: Committed but not delivered
   - `delivered`: Received by NGO
   - `cancelled`: Donation cancelled

### 4. Alert Model (`models/Alert.js`)

```javascript
const alertSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  message: { type: String, required: true },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  location: {
    address: String,
    lat: Number,
    lng: Number
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
```

**Features:**

1. **Active Flag**
   - Soft delete (don't remove, deactivate)
   - Keep history
   - Can reactivate if needed

2. **Severity Levels**
   - Color-coded in UI
   - Prioritization
   - Filtering

3. **Optional Location**
   - Some alerts are general
   - Some are location-specific

---

## Authentication & Authorization

### JWT Implementation

#### Token Generation
```javascript
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};
```

**How JWT Works:**
1. User logs in with credentials
2. Server verifies credentials
3. Server creates JWT with user ID
4. Client stores token
5. Client sends token with every request
6. Server verifies token

**JWT Structure:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0YTFiMiIsImlhdCI6MTY4ODU1MzEyMH0.signature
[        Header         ].[          Payload          ].[Signature]
```

**Payload:**
```json
{
  "id": "64a1b2c3d4e5f6g7h8i9j0k1",
  "iat": 1688553120,
  "exp": 1691145120
}
```

### Registration Endpoint (`routes/auth.js`)

```javascript
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['volunteer', 'ngo', 'admin', 'donor']).withMessage('Invalid role')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, password, role, skills, phone, location, organizationName } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name, email, password, role,
      skills: role === 'volunteer' ? skills : undefined,
      phone, location,
      organizationName: role === 'ngo' ? organizationName : undefined,
      verified: role === 'admin' ? true : false
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
```

**Step-by-Step:**

1. **Input Validation**
   ```javascript
   body('email').isEmail()
   ```
   - Validates before processing
   - Returns clear error messages
   - Prevents invalid data

2. **Check Existing User**
   ```javascript
   const userExists = await User.findOne({ email });
   ```
   - Prevents duplicate accounts
   - Returns early if exists

3. **Create User**
   ```javascript
   await User.create({ ... });
   ```
   - Password auto-hashed by pre-save hook
   - Returns user object

4. **Return Token**
   - Client can immediately authenticate
   - No second login required

### Login Endpoint

```javascript
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  });
});
```

**Security Notes:**
- Same error message for both cases (email not found, wrong password)
- Prevents user enumeration attacks
- 401 status (Unauthorized)

### Authentication Middleware (`middleware/auth.js`)

```javascript
exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};
```

**How It Works:**
1. Extract token from `Authorization: Bearer <token>` header
2. Verify token with secret
3. Decode to get user ID
4. Fetch user from database
5. Attach user to request object
6. Call `next()` to proceed

**Usage:**
```javascript
router.get('/protected', protect, (req, res) => {
  // req.user is available here
  res.json({ message: `Hello ${req.user.name}` });
});
```

### Role-Based Access Control (RBAC)

```javascript
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `User role '${req.user.role}' is not authorized` 
      });
    }
    next();
  };
};
```

**Usage:**
```javascript
// Only NGOs and admins can post needs
router.post('/needs', protect, authorize('ngo', 'admin'), createNeed);

// Only admins can create alerts
router.post('/alerts', protect, authorize('admin'), createAlert);

// Only donors and admins can donate
router.post('/donations', protect, authorize('donor', 'admin'), createDonation);
```

**Status Codes:**
- **401 Unauthorized**: Not logged in
- **403 Forbidden**: Logged in but insufficient permissions

---

## API Architecture

### RESTful Principles

| HTTP Method | Endpoint | Action |
|-------------|----------|--------|
| POST | `/api/needs` | Create need |
| GET | `/api/needs` | List all needs |
| GET | `/api/needs/:id` | Get single need |
| PUT | `/api/needs/:id` | Update need |
| DELETE | `/api/needs/:id` | Delete need |

**Why REST?**
- Standard conventions
- Predictable URLs
- Clear semantics
- Easy to understand

### Needs Routes (`routes/needs.js`)

#### Create Need
```javascript
router.post('/', protect, authorize('ngo', 'admin'), async (req, res) => {
  try {
    const { title, description, type, quantity, urgency, location } = req.body;

    const need = await Need.create({
      title, description, type, quantity, urgency, location,
      postedBy: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    const populatedNeed = await Need.findById(need._id)
      .populate('postedBy', 'name email organizationName');
    
    res.status(201).json(populatedNeed);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
```

**Key Points:**

1. **Auto-Approval for Admins**
   ```javascript
   status: req.user.role === 'admin' ? 'approved' : 'pending'
   ```
   - Admins bypass approval
   - NGOs need approval
   - Business logic in code

2. **Population**
   ```javascript
   .populate('postedBy', 'name email organizationName')
   ```
   - Joins User data
   - Only specific fields
   - Returns enriched object

3. **Status Code 201**
   - Indicates resource created
   - RESTful convention

#### Get All Needs (with Filtering)
```javascript
router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    
    // Non-admin users only see approved needs
    if (req.user.role !== 'admin') {
      query.status = 'approved';
    }

    // Filter by type if provided
    if (req.query.type) {
      query.type = req.query.type;
    }

    // Filter by status if provided
    if (req.query.status) {
      query.status = req.query.status;
    }

    const needs = await Need.find(query)
      .populate('postedBy', 'name email organizationName')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(needs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

**Query Building:**
```javascript
let query = {};
if (condition) query.field = value;
await Model.find(query);
```

**Benefits:**
- Dynamic query building
- Flexible filtering
- Role-based visibility

**Example Requests:**
```
GET /api/needs                    // All approved (non-admin)
GET /api/needs?type=food          // Food needs only
GET /api/needs?status=pending     // Pending (admin only)
```

#### Update Need
```javascript
router.put('/:id', protect, async (req, res) => {
  try {
    const need = await Need.findById(req.params.id);

    if (!need) {
      return res.status(404).json({ message: 'Need not found' });
    }

    // Check authorization
    if (need.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this need' });
    }

    const { title, description, type, quantity, urgency, location, status } = req.body;

    need.title = title || need.title;
    need.description = description || need.description;
    need.type = type || need.type;
    need.quantity = quantity || need.quantity;
    need.urgency = urgency || need.urgency;
    need.location = location || need.location;
    
    // Only admin can update status
    if (req.user.role === 'admin' && status) {
      need.status = status;
      if (status === 'approved') {
        need.approvedBy = req.user._id;
      }
    }

    need.updatedAt = Date.now();

    const updatedNeed = await need.save();
    res.json(updatedNeed);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

**Authorization Logic:**
- Owner can update own need
- Admin can update any need
- Only admin can change status
- Set approvedBy on approval

**Partial Updates:**
```javascript
need.title = title || need.title;
```
- Only update if provided
- Keep existing value otherwise
- Flexible updates

### Donations Routes (`routes/donations.js`)

#### Create Donation
```javascript
router.post('/', protect, authorize('donor', 'admin'), async (req, res) => {
  try {
    const { need, donationType, amount, itemType, quantity, message } = req.body;

    const needExists = await Need.findById(need);
    if (!needExists) {
      return res.status(404).json({ message: 'Need not found' });
    }

    if (needExists.status !== 'approved') {
      return res.status(400).json({ message: 'Can only donate to approved needs' });
    }

    const donation = await Donation.create({
      donor: req.user._id,
      need,
      donationType,
      amount: donationType === 'money' ? amount : undefined,
      itemType: donationType === 'item' ? itemType : undefined,
      quantity: donationType === 'item' ? quantity : undefined,
      message
    });

    const populatedDonation = await Donation.findById(donation._id)
      .populate('donor', 'name email phone')
      .populate('need', 'title type location');

    res.status(201).json(populatedDonation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

**Business Rules:**
1. Need must exist
2. Need must be approved
3. Money donations have `amount`
4. Item donations have `itemType` + `quantity`

**Conditional Fields:**
```javascript
amount: donationType === 'money' ? amount : undefined
```
- Only include relevant fields
- Cleaner data model

### Alerts Routes (`routes/alerts.js`)

#### Create Alert (Admin Only)
```javascript
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { title, message, severity, location } = req.body;

    const alert = await Alert.create({
      title, message, severity, location,
      createdBy: req.user._id
    });

    const populatedAlert = await Alert.findById(alert._id)
      .populate('createdBy', 'name email');
    
    res.status(201).json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

#### Get Active Alerts
```javascript
router.get('/', protect, async (req, res) => {
  try {
    const alerts = await Alert.find({ active: true })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

**Query:**
```javascript
{ active: true }
```
- Only active alerts
- Soft delete pattern
- Keeps history

---

## Middleware Implementation

### CORS Configuration

```javascript
const cors = require('cors');
app.use(cors());
```

**What CORS Does:**
- Allows cross-origin requests
- Frontend (localhost:3000) → Backend (localhost:5001)
- Required for development
- Production: Configure specific origins

### Body Parsing

```javascript
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

**Why Both?**
- `express.json()`: Parses JSON bodies
- `express.urlencoded()`: Parses form data
- Makes `req.body` available

### Error Handling Middleware

```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});
```

**Why Last?**
- Catches all unhandled errors
- Prevents server crashes
- Returns clean error response
- Hides details in production

### Request Logging (Future)

```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

---

## Error Handling

### Try-Catch Pattern

```javascript
router.get('/', async (req, res) => {
  try {
    const data = await Model.find();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
```

**Why Async/Await with Try-Catch?**
- Cleaner than callbacks
- Easier error handling
- Synchronous-looking code
- Industry standard

### Status Codes

| Code | Meaning | When to Use |
|------|---------|-------------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation errors |
| 401 | Unauthorized | Not logged in |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Unexpected error |

### Validation with express-validator

```javascript
const { body, validationResult } = require('express-validator');

router.post('/register', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});
```

**Benefits:**
- Declarative validation
- Clear error messages
- Prevents invalid data
- Separates validation logic

---

## Security Practices

### 1. Environment Variables

```javascript
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
const MONGODB_URI = process.env.MONGODB_URI;
```

**Why .env?**
- Keeps secrets out of code
- Different configs for dev/prod
- Can't accidentally commit secrets

### 2. Password Hashing

```javascript
const bcrypt = require('bcryptjs');
const hashedPassword = await bcrypt.hash(password, 10);
```

**Why bcrypt?**
- Slow by design (prevents brute force)
- Salted automatically
- Industry standard
- Can't be reversed

### 3. JWT Security

**Best Practices:**
- Long, random secret (64+ characters)
- Reasonable expiry (30 days)
- HTTPS in production
- Secure storage (httpOnly cookies in production)

### 4. Input Sanitization

```javascript
trim: true  // Removes whitespace
lowercase: true  // Normalizes email
```

**Mongoose Validation:**
```javascript
required: true
minlength: 6
enum: ['option1', 'option2']
```

### 5. SQL Injection Prevention

**MongoDB + Mongoose:**
- NoSQL doesn't have SQL injection
- But still validate input
- Use parameterized queries

### 6. Authorization Checks

```javascript
// Check ownership
if (resource.owner.toString() !== req.user._id.toString()) {
  return res.status(403).json({ message: 'Not authorized' });
}
```

**Always:**
- Verify user owns resource
- Check role permissions
- Use middleware for consistency

---

## Data Seeding

### Seed Script (`utils/seed.js`)

**Purpose:**
- Development data
- Testing
- Demo for exam
- Consistent state

#### Structure

```javascript
const seedData = async () => {
  try {
    // 1. Drop collections (clean slate)
    await mongoose.connection.db.dropCollection('users').catch(() => {});
    
    // 2. Create admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@reliefconnect.com',
      password: 'admin123',
      role: 'admin'
    });

    // 3. Create volunteers
    const volunteers = await User.create([...]);

    // 4. Create NGOs
    const ngos = await User.create([...]);

    // 5. Create donors
    const donors = await User.create([...]);

    // 6. Create needs (with references)
    const needs = await Need.create([{
      title: 'Urgent: Food Packets',
      postedBy: ngos[0]._id,
      approvedBy: admin._id
    }]);

    // 7. Create donations (with references)
    const donations = await Donation.create([{
      donor: donors[0]._id,
      need: needs[0]._id
    }]);

    // 8. Create alerts
    const alerts = await Alert.create([...]);

    console.log('✅ Data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};
```

**Key Techniques:**

1. **Drop Collections**
   ```javascript
   await mongoose.connection.db.dropCollection('users').catch(() => {});
   ```
   - Removes all data
   - Ensures clean state
   - `.catch(() => {})` ignores "doesn't exist" errors

2. **Create with Arrays**
   ```javascript
   const volunteers = await User.create([obj1, obj2, obj3]);
   ```
   - Returns array of created documents
   - Can reference later

3. **Reference by Index**
   ```javascript
   postedBy: ngos[0]._id
   ```
   - Use created users in needs
   - Maintains relationships

4. **Process.exit**
   ```javascript
   process.exit(0);  // Success
   process.exit(1);  // Error
   ```
   - Stops script after completion
   - Returns exit code to terminal

**Running:**
```bash
npm run seed
```

**Defined in package.json:**
```json
"scripts": {
  "seed": "node utils/seed.js"
}
```

---

## Database Relationships

### One-to-Many (User → Needs)

```javascript
// Need schema
postedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User'
}

// Query with population
const needs = await Need.find()
  .populate('postedBy', 'name organizationName');
```

**Result:**
```javascript
{
  _id: "...",
  title: "Food Packets",
  postedBy: {
    _id: "...",
    name: "Red Cross Relief",
    organizationName: "Red Cross India"
  }
}
```

### Many-to-Many (Implicit)

**Donations link Users and Needs:**
```javascript
// Donation schema
donor: { type: ObjectId, ref: 'User' }
need: { type: ObjectId, ref: 'Need' }

// Find all donations for a user
await Donation.find({ donor: userId });

// Find all donations for a need
await Donation.find({ need: needId });
```

---

## API Best Practices

### 1. Consistent Response Format

**Success:**
```json
{
  "data": [...],
  "count": 10
}
```

**Error:**
```json
{
  "message": "Error description",
  "error": "Details (dev only)"
}
```

### 2. Pagination (Future Enhancement)

```javascript
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 10;
const skip = (page - 1) * limit;

const needs = await Need.find().skip(skip).limit(limit);
```

### 3. Filtering & Sorting

```javascript
// Sort by newest
.sort({ createdAt: -1 })

// Sort by urgency
.sort({ urgency: 1 })

// Filter and sort
Need.find({ type: 'food' }).sort({ createdAt: -1 })
```

### 4. Population Strategy

**Only populate what you need:**
```javascript
.populate('postedBy', 'name email')  // Good
.populate('postedBy')                 // Returns everything
```

### 5. Projection

**Return only specific fields:**
```javascript
User.findById(id).select('-password')  // Exclude password
User.find().select('name email')       // Only name and email
```

---

## Performance Considerations

### 1. Indexing

**Automatic indexes:**
```javascript
unique: true  // Creates index
```

**Manual indexes:**
```javascript
userSchema.index({ email: 1 });
needSchema.index({ status: 1, createdAt: -1 });
```

### 2. Lean Queries

```javascript
const needs = await Need.find().lean();
```
- Returns plain JavaScript objects
- Faster (no Mongoose overhead)
- Use when you don't need methods

### 3. Query Optimization

**Bad:**
```javascript
const users = await User.find();
for (let user of users) {
  const needs = await Need.find({ postedBy: user._id });
}
```

**Good:**
```javascript
const needs = await Need.find().populate('postedBy');
```

### 4. Connection Pooling

Mongoose handles automatically:
```javascript
mongoose.connect(uri, {
  maxPoolSize: 10
});
```

---

## Testing Strategy (For Future)

### Unit Tests
```javascript
describe('User Model', () => {
  it('should hash password before save', async () => {
    const user = new User({ password: 'test123' });
    await user.save();
    expect(user.password).not.toBe('test123');
  });
});
```

### Integration Tests
```javascript
describe('POST /api/auth/login', () => {
  it('should return token on valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@test.com', password: 'test123' });
    
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });
});
```

---

## Deployment Checklist

1. ✅ Environment variables (.env)
2. ✅ Production MongoDB (Atlas)
3. ✅ CORS configuration (specific origins)
4. ⚠️ Rate limiting (not implemented)
5. ⚠️ Helmet.js (security headers)
6. ⚠️ Compression middleware
7. ⚠️ PM2 for process management
8. ⚠️ Logging (Winston/Morgan)

---

## Exam Key Points

### Node.js Fundamentals
- Event-driven, non-blocking I/O
- CommonJS modules (require/exports)
- Async/await for asynchronous code
- Error handling with try-catch

### Express.js
- Middleware architecture
- Routing (GET, POST, PUT, DELETE)
- Request/response cycle
- Error handling middleware

### MongoDB & Mongoose
- Document-oriented database
- Schema design and validation
- Relationships (embedded vs referenced)
- CRUD operations
- Population and aggregation

### Authentication
- JWT token-based auth
- Password hashing with bcrypt
- Middleware for protection
- Role-based access control

### RESTful API Design
- Resource-based URLs
- HTTP method semantics
- Status codes
- Query parameters for filtering

### Security
- Environment variables
- Input validation
- Authorization checks
- Error message safety

---

This backend demonstrates production-ready patterns while maintaining simplicity for exam evaluation. All code follows industry best practices and is thoroughly commented for learning purposes.
