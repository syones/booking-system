# BookIt — Multi-Vendor Appointment Booking Platform

A full-stack appointment booking platform where business owners can list their services and manage bookings, and customers can browse, book, and manage their appointments — all in real time. Built with a Django REST Framework API and a React frontend.

## Features

### For Customers
- Browse services and available time slots
- Book appointments (login required)
- View a personal dashboard of upcoming and past appointments
- Cancel appointments, which automatically frees up the time slot

### For Business Owners
- Sign up with a dedicated "Business Owner" role
- Create and manage a business profile (name, bio)
- Add and manage their own services (name, description, duration, price)
- Add available time slots for their business
- View and manage incoming appointments (confirm, complete, or cancel)
- Dashboard scoped to their own business only — no visibility into other vendors' data

### Platform-wide
- JWT-based authentication with role-based access control (customer vs. business owner)
- Real-time UI updates (no manual refresh needed after booking, cancelling, or status changes)
- Responsive, modern UI with a consistent design system
- Prevents double-booking and automatically frees slots on cancellation

## Tech Stack

- **Backend:** Django, Django REST Framework, Simple JWT
- **Frontend:** React (Vite), React Router
- **Database:** SQLite (default, easily swappable for PostgreSQL/MySQL)
- **Styling:** Custom CSS with a shared design system (CSS variables)

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+

### Backend Setup

1. Navigate to the backend folder
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment
   ```bash
   python -m venv venv
   venv\Scripts\activate      # Windows
   source venv/bin/activate   # macOS/Linux
   ```

3. Install dependencies
   ```bash
   pip install -r requirements.txt
   ```

4. Apply migrations
   ```bash
   python manage.py migrate
   ```

5. Create a superuser (optional, for Django admin access)
   ```bash
   python manage.py createsuperuser
   ```

6. Run the development server
   ```bash
   python manage.py runserver
   ```
   The API will be available at `http://127.0.0.1:8000/`.

### Frontend Setup

1. Navigate to the frontend folder
   ```bash
   cd frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Run the development server
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173/`.

## Project Structure

```
booking-system/
├── backend/
│   ├── appointments/         # Main app: models, serializers, views, auth
│   │   ├── models.py         # Service, Provider, TimeSlot, Appointment, UserProfile
│   │   ├── serializers.py
│   │   ├── views.py          # ViewSets + auth endpoints
│   │   └── urls.py
│   ├── booking_backend/      # Django project settings
│   ├── requirements.txt
│   └── manage.py
└── frontend/
    ├── src/
    │   ├── App.jsx            # Routing and navbar
    │   ├── AuthContext.jsx    # Authentication state management
    │   ├── HomePage.jsx
    │   ├── BookingPage.jsx / BookingForm.jsx
    │   ├── AdminPage.jsx / AdminView.jsx / BusinessDashboard.jsx
    │   ├── CustomerDashboard.jsx
    │   ├── Login.jsx / Register.jsx
    │   └── Footer.jsx
    └── package.json
```

## API Overview

| Endpoint | Description |
|---|---|
| `POST /api/register/` | Create a new account (customer or business owner) |
| `POST /api/login/` | Obtain JWT access/refresh tokens |
| `GET /api/me/` | Get the current authenticated user |
| `GET /api/services/` | List active services |
| `GET/POST /api/providers/` | List or create business profiles |
| `GET /api/providers/my_provider/` | Get the logged-in business owner's profile |
| `GET/POST /api/timeslots/` | List available slots or create one (business owner) |
| `GET/POST/PATCH /api/appointments/` | List, create, or update appointments (scoped by role) |

## Notes

This project was built as a portfolio piece to demonstrate full-stack development with a Django REST API and a React frontend, including authentication, role-based access control, and a multi-vendor data model.

## License

This project is open source and available for reference under the MIT License.
