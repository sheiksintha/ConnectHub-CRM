# ConnectHub CRM

A full-stack Customer Relationship Management (CRM) application built using the MERN stack. ConnectHub helps manage customers, track business leads, and maintain customer interactions through a centralized dashboard.

## Project Overview

ConnectHub is designed to simplify customer relationship management by organizing customer information, monitoring potential business opportunities, and recording customer communications.

## Features

### Dashboard
- View total customers and leads.
- Monitor qualified and converted leads.
- View recently added customers and leads.
- Dynamic statistics from the database.

### Customer Management
- Create, view, update and delete customers.
- Store customer name, email, phone, company and address.
- Search customers by name, email or phone.
- Validate customer information.
- Prevent duplicate email addresses.

### Lead Management
- Create, view, update and delete leads.
- Associate leads with customers.
- Track lead sources: Website, LinkedIn, Referral, Email and Other.
- Manage lead statuses: New, Contacted, Qualified, Converted and Lost.
- Record estimated lead values and notes.

### Interaction Management
- Create, view, update and delete interactions.
- Associate interactions with customers.
- Record Calls, Emails and Meetings.
- Maintain interaction descriptions and dates.

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Routing | React Router 7 |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas |
| ODM | Mongoose 9 |
| Development Tools | VS Code, Postman, CodeZero, Git |

## Application Architecture

```text
ConnectHub/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── docs/
│   └── screenshots/
│       ├── dashboard.png
│       ├── customers.png
│       ├── leads.png
│       └── interactions.png
│
├── .gitignore
└── README.md
```

### Architecture Flow

React Frontend → Axios → Express REST API → Mongoose → MongoDB Atlas.

The application follows a modular backend structure using routes, controllers and models.

## Screenshots

### Dashboard
![ConnectHub Dashboard](docs/screenshots/dashboard.png)

### Customer Management
![Customer Management](docs/screenshots/customers.png)

### Lead Management
![Lead Management](docs/screenshots/leads.png)

### Interaction Management
![Interaction Management](docs/screenshots/interactions.png)

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git
- VS Code

### 1. Clone the Repository

```bash
git clone https://github.com/sheiksintha/ConnectHub-CRM.git
cd ConnectHub-CRM
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

Start the backend:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create your local environment file by copying `.env.example` to `.env`.

Configure the API base URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

For production deployment, configure `VITE_API_BASE_URL` with the deployed backend API address before building the frontend.

**Security:** Never commit actual `.env` files or database credentials to GitHub. Only commit `.env.example` templates.

## API Overview

Base URL: `http://localhost:5000/api`

| Module | Endpoint Prefix | Operations |
|---|---|---|
| Customers | `/customers` | CRUD and search |
| Leads | `/leads` | CRUD and filtering |
| Interactions | `/interactions` | CRUD |

The backend uses REST API conventions and JSON request/response data.

## Validation and Error Handling

- Required-field validation.
- Email format validation.
- Phone number validation.
- Duplicate email detection.
- MongoDB ObjectId validation.
- Customer reference validation.
- Lead source and status validation.
- Non-negative estimated lead values.
- Interaction type and date validation.
- Appropriate HTTP status codes.
- Restricted update fields through allow-listing.

## Testing

The application was manually tested using the frontend and Postman.

Tested workflows:
- Customer CRUD operations.
- Lead CRUD operations.
- Interaction CRUD operations.
- Invalid input validation.
- Duplicate email handling.
- Customer association in leads and interactions.
- Dashboard statistics and recent records.

## CodeZero AI Development Experience

CodeZero VS Code extension was used as a development assistance tool during the project.

### Activity 1: Repository Architecture Analysis

Used CodeZero to review frontend components, backend routes, controllers, models and database relationships.

**Outcome:** Understood the project architecture and identified areas for improvement.

### Activity 2: Customer Backend Validation Review

Used CodeZero to examine customer model validation, duplicate email handling, update validation, ObjectId checks and search functionality.

**Outcome:** Identified and addressed validation and error-handling weaknesses.

### Activity 3: Final Backend Quality Review

Used CodeZero to review the Customer, Lead and Interaction modules, API consistency, security concerns and backend quality.

**Outcome:** Received an overall backend quality assessment of 8.5/10 and a recommended final testing checklist.

All suggested changes were reviewed against the actual source code and independently tested where applicable.

### Activity 4: Frontend Architecture and Code Quality Review

Used CodeZero to analyse the React frontend architecture, component organisation, Axios API integration, routing, validation and error handling.

**Outcome:** Received a frontend quality assessment of 7/10 and identified improvement opportunities, including environment-based API configuration.

### Activity 5: Frontend API Environment Configuration Review

Used CodeZero to review `frontend/src/services/api.js`, `frontend/.env.example` and Git ignore configuration.

The review covered:
- Vite environment variable configuration.
- Axios API base URL and fallback.
- Environment file protection.
- Local development and production configuration.
- Potential configuration and security issues.

**Outcome:** Received a configuration review score of 9/10. The review confirmed the environment configuration followed Vite conventions and identified minor documentation and production fallback improvements. No files were modified during this review.

## Known Limitations

- Authentication and role-based authorization are not implemented.
- Pagination is not currently implemented.
- API rate limiting is not implemented.
- Automated backend test coverage remains a future improvement.
- Production deployment and hosting configuration remain future improvements.

## Future Improvements

- Authentication and authorization.
- Pagination and advanced filtering.
- Automated testing.
- Production deployment.
- Improved monitoring and logging.

## Author

**Sheik Sintha**

MCA Student | Aspiring Software Developer

## Repository

[ConnectHub CRM – GitHub](https://github.com/sheiksintha/ConnectHub-CRM)

---