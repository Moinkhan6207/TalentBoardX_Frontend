# 🚀 TalentBoardX - Role-Based Job Board Platform

A modern, responsive job portal with three role-based dashboards: Job Seeker, Employer, and Admin.

## 🧠 Tech Stack
- **React (Vite)** - Fast, component-based frontend
- **Tailwind CSS** - Utility-first responsive UI
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Zustand** - Lightweight state management

## 📦 Installation

```bash
npm install
```

## 🚀 Development

```bash
npm run dev
```

Visit `http://localhost:3000`

## 🧪 Mock Login Credentials

### Job Seeker
- Email: `jobseeker@test.com`
- Password: `123456`
- Redirects to: `/jobs`

### Employer
- Email: `employer@test.com`
- Password: `123456`
- Redirects to: `/employer/dashboard`

### Admin
- Email: `admin@test.com`
- Password: `123456`
- Redirects to: `/admin/dashboard`

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/          # Page components
├── layouts/        # Layout wrappers
├── services/       # API and business logic
├── store/          # Zustand state management
└── routes/         # Routing configuration
```

## ✨ Features

### Job Seeker Dashboard
- Browse and search jobs
- Apply to positions
- Track applications
- Manage profile
- AI resume feedback

### Employer Dashboard
- Post new jobs
- Manage job listings
- View applicants with AI scores
- Download resumes
- Analytics dashboard

### Admin Dashboard
- User management
- Job moderation
- Platform analytics
- Role-based access control

## 🎨 UI Features
- Responsive design for all devices
- Modern gradient themes
- Smooth animations and transitions
- Professional card layouts
- Loading states and skeletons

## 📝 License
MIT
