# MEPCO Complaint Agent

A responsive web application for lodging and tracking electrical complaints with MEPCO (Multan Electric Power Company).

## Features

- 📱 Fully responsive design (mobile, tablet, desktop)
- 📝 Easy complaint submission form
- 📊 Real-time complaint tracking dashboard
- 🔔 Notification system
- 📈 Complaint statistics and analytics
- 🔐 User authentication
- 💾 Database integration
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Chart.js (for analytics)
- Axios (for API calls)

### Backend
- Node.js / Express
- MongoDB
- JWT Authentication
- Nodemailer (for notifications)

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Setup

1. Clone the repository
```bash
git clone https://github.com/QaisarMQM/MEPCO-Complaint-Agent.git
cd MEPCO-Complaint-Agent
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Configure environment variables
```bash
# backend/.env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password

# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the application
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Complaints
- `GET /api/complaints` - Get all complaints
- `GET /api/complaints/:id` - Get complaint details
- `POST /api/complaints` - Submit new complaint
- `PUT /api/complaints/:id` - Update complaint status
- `DELETE /api/complaints/:id` - Delete complaint

### Dashboard
- `GET /api/dashboard/stats` - Get complaint statistics
- `GET /api/dashboard/recent` - Get recent complaints

## Project Structure

```
MEPCO-Complaint-Agent/
├── backend/
│   ├── models/
│   ├── routes/
│   ├��─ controllers/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

## Support

For support, email support@mepco.com or create an issue on GitHub.
