# ReliefConnect API Documentation

Base URL: `http://localhost:5000/api`

All authenticated endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user with role-based profile.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "volunteer",
  "phone": "+91-9876543210",
  "skills": ["First Aid", "Search and Rescue"],
  "organizationName": "Red Cross" 
}
```

**Fields:**
- `name` (string, required): User's full name
- `email` (string, required): Valid email address
- `password` (string, required): Minimum 6 characters
- `role` (string, required): One of: volunteer, ngo, admin, donor
- `phone` (string, optional): Contact number
- `skills` (array, optional): Array of skills (for volunteers)
- `organizationName` (string, optional): Organization name (for NGOs)

**Response (201):**
```json
{
  "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "volunteer",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Login
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "volunteer",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## User Endpoints

### Get Current User Profile
**GET** `/users/me`

🔒 **Auth Required**

**Response (200):**
```json
{
  "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "volunteer",
  "phone": "+91-9876543210",
  "skills": ["First Aid", "Search and Rescue"],
  "availability": "available",
  "location": {
    "address": "Mumbai, Maharashtra",
    "lat": 19.0760,
    "lng": 72.8777
  },
  "verified": false,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Update Profile
**PUT** `/users/me`

🔒 **Auth Required**

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "+91-9876543211",
  "skills": ["First Aid", "Medical Support"],
  "availability": "busy",
  "location": {
    "address": "Mumbai, Maharashtra",
    "lat": 19.0760,
    "lng": 72.8777
  }
}
```

**Response (200):** Updated user object

---

### Get All Volunteers
**GET** `/users/volunteers`

🔒 **Auth Required**

Get list of all registered volunteers.

**Response (200):**
```json
[
  {
    "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
    "name": "Rajesh Kumar",
    "email": "rajesh@example.com",
    "role": "volunteer",
    "skills": ["First Aid", "Search and Rescue"],
    "availability": "available",
    "location": { ... }
  }
]
```

---

### Get User by ID
**GET** `/users/:id`

🔒 **Auth Required**

**Response (200):** User object

---

## Need Endpoints

### Create Need
**POST** `/needs`

🔒 **Auth Required** (NGO or Admin only)

Post a new relief need.

**Request Body:**
```json
{
  "title": "Urgent: Food Packets for 500 Families",
  "description": "Severe flooding has displaced families...",
  "type": "food",
  "quantity": "500 packets",
  "urgency": "critical",
  "location": {
    "address": "Alappuzha, Kerala",
    "lat": 9.4981,
    "lng": 76.3388
  }
}
```

**Fields:**
- `type`: food, medicine, shelter, clothing, volunteers, other
- `urgency`: low, medium, high, critical
- `status`: Auto-set to "pending" (NGOs) or "approved" (Admins)

**Response (201):** Created need object with populated `postedBy`

---

### Get All Needs
**GET** `/needs`

🔒 **Auth Required**

Get all needs (admins see all, others see only approved).

**Query Parameters:**
- `type` (optional): Filter by type (food, medicine, etc.)
- `status` (optional): Filter by status (pending, approved, etc.)

**Response (200):**
```json
[
  {
    "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Urgent: Food Packets for 500 Families",
    "description": "Severe flooding...",
    "type": "food",
    "quantity": "500 packets",
    "urgency": "critical",
    "location": {
      "address": "Alappuzha, Kerala",
      "lat": 9.4981,
      "lng": 76.3388
    },
    "status": "approved",
    "postedBy": {
      "_id": "...",
      "name": "Red Cross Relief",
      "organizationName": "Red Cross Relief India"
    },
    "approvedBy": { ... },
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Single Need
**GET** `/needs/:id`

🔒 **Auth Required**

**Response (200):** Need object with populated references

---

### Update Need
**PUT** `/needs/:id`

🔒 **Auth Required** (NGO who posted it or Admin)

**Request Body:**
```json
{
  "title": "Updated Title",
  "status": "approved"
}
```

**Note:** Only admins can update `status` field.

**Response (200):** Updated need object

---

### Delete Need
**DELETE** `/needs/:id`

🔒 **Auth Required** (NGO who posted it or Admin)

**Response (200):**
```json
{
  "message": "Need removed"
}
```

---

### Get My Posted Needs
**GET** `/needs/my/posts`

🔒 **Auth Required** (NGO or Admin only)

Get needs posted by current user.

**Response (200):** Array of need objects

---

## Donation Endpoints

### Create Donation
**POST** `/donations`

🔒 **Auth Required** (Donor or Admin only)

Make a donation to a specific need.

**Request Body:**
```json
{
  "need": "64a1b2c3d4e5f6g7h8i9j0k1",
  "donationType": "money",
  "amount": 50000,
  "message": "Hope this helps!"
}
```

Or for item donation:
```json
{
  "need": "64a1b2c3d4e5f6g7h8i9j0k1",
  "donationType": "item",
  "itemType": "Medical Kit",
  "quantity": "50 kits",
  "message": "Donating first aid kits"
}
```

**Fields:**
- `donationType`: money or item
- `amount` (number): Required if type is money
- `itemType` (string): Required if type is item
- `quantity` (string): Required if type is item
- `status`: Auto-set to "pledged"

**Response (201):** Created donation object with populated references

---

### Get All Donations
**GET** `/donations`

🔒 **Auth Required** (Admin only)

**Response (200):** Array of all donations

---

### Get My Donations
**GET** `/donations/my`

🔒 **Auth Required**

Get donations made by current user.

**Response (200):**
```json
[
  {
    "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
    "donor": "...",
    "need": {
      "_id": "...",
      "title": "Food Packets",
      "type": "food"
    },
    "donationType": "money",
    "amount": 50000,
    "message": "Hope this helps!",
    "status": "pledged",
    "donatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Donations for Need
**GET** `/donations/need/:needId`

🔒 **Auth Required**

Get all donations for a specific need.

**Response (200):** Array of donations

---

### Update Donation
**PUT** `/donations/:id`

🔒 **Auth Required** (Donor who made it or Admin)

**Request Body:**
```json
{
  "status": "delivered"
}
```

**Status values:** pledged, delivered, cancelled

**Response (200):** Updated donation object

---

### Delete Donation
**DELETE** `/donations/:id`

🔒 **Auth Required** (Donor who made it or Admin)

**Response (200):**
```json
{
  "message": "Donation removed"
}
```

---

## Alert Endpoints

### Create Alert
**POST** `/alerts`

🔒 **Auth Required** (Admin only)

Post an emergency alert.

**Request Body:**
```json
{
  "title": "🚨 CRITICAL: Heavy Rainfall Warning",
  "message": "All residents in low-lying areas must evacuate...",
  "severity": "critical",
  "location": {
    "address": "Kerala State",
    "lat": 10.8505,
    "lng": 76.2711
  }
}
```

**Fields:**
- `severity`: low, medium, high, critical
- `active`: Auto-set to true
- `location`: Optional

**Response (201):** Created alert object

---

### Get Active Alerts
**GET** `/alerts`

🔒 **Auth Required**

Get all active alerts.

**Response (200):**
```json
[
  {
    "_id": "64a1b2c3d4e5f6g7h8i9j0k1",
    "title": "🚨 CRITICAL: Heavy Rainfall Warning",
    "message": "All residents must evacuate...",
    "severity": "critical",
    "location": {
      "address": "Kerala State",
      "lat": 10.8505,
      "lng": 76.2711
    },
    "createdBy": {
      "_id": "...",
      "name": "Admin User"
    },
    "active": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get All Alerts (Including Inactive)
**GET** `/alerts/all`

🔒 **Auth Required** (Admin only)

**Response (200):** Array of all alerts

---

### Update Alert
**PUT** `/alerts/:id`

🔒 **Auth Required** (Admin only)

**Request Body:**
```json
{
  "title": "Updated Title",
  "message": "Updated message",
  "active": false
}
```

**Response (200):** Updated alert object

---

### Delete Alert
**DELETE** `/alerts/:id`

🔒 **Auth Required** (Admin only)

**Response (200):**
```json
{
  "message": "Alert removed"
}
```

---

## Error Responses

All endpoints may return these error responses:

**400 Bad Request:**
```json
{
  "message": "Validation error",
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "message": "Not authorized, no token"
}
```

**403 Forbidden:**
```json
{
  "message": "User role 'volunteer' is not authorized to access this route"
}
```

**404 Not Found:**
```json
{
  "message": "Need not found"
}
```

**500 Server Error:**
```json
{
  "message": "Server error",
  "error": "Detailed error message"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. For production:
- Implement rate limiting on auth endpoints
- Add request throttling for API calls
- Monitor for abuse patterns

---

## Notes

1. **Authentication:** Store JWT token in localStorage on frontend
2. **Token Expiry:** Tokens expire after 30 days
3. **Role Permissions:**
   - Volunteers: View needs, update own profile
   - NGOs: Post needs, view own needs
   - Donors: View needs, make donations, view own donations
   - Admins: Full access to all resources
4. **Coordinates:** Use decimal format (e.g., 19.0760, 72.8777)
5. **Pagination:** Not implemented - all results returned
6. **Search:** Use query parameters for basic filtering

---

## Testing with cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"volunteer"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

**Get Needs (with auth):**
```bash
curl http://localhost:5000/api/needs \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

For more details, refer to the route files in `backend/routes/`
