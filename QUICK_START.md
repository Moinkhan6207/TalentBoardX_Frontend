# 🚀 TalentBoardX - Quick Start Guide

## ▶️ Running the Application

The server is already running at: **http://localhost:3000**

If you need to restart:
```bash
npm run dev
```

## 🔑 Login Credentials

| Role | Email | Password | Dashboard |
|------|-------|----------|-----------|
| **Job Seeker** | `jobseeker@test.com` | `123456` | `/jobs` |
| **Employer** | `employer@test.com` | `123456` | `/employer/dashboard` |
| **Admin** | `admin@test.com` | `123456` | `/admin/dashboard` |

## 📱 Key Features by Role

### 👤 Job Seeker
- Browse & search jobs
- Apply to positions
- Track applications
- Manage profile
- AI resume feedback

### 🏢 Employer
- Dashboard with stats
- Post new jobs
- Manage job listings
- View applications

### ⚙️ Admin
- Platform overview
- User management
- Job moderation
- Analytics dashboard

## 🎯 Quick Test Path

1. **Start at Home**: Visit `http://localhost:3000`
2. **Login**: Click "Login" → Use any role credentials above
3. **Explore**: Navigate through role-specific features
4. **Switch Roles**: Logout and login with different credentials

## 📦 Project Stats

- **28 Source Files** created
- **3 Role-Based Dashboards**
- **12 Pages** total
- **5 Shared Components**
- **5 Services** for mock data
- **Full Routing** with protection
- **State Management** with Zustand

## 🛠️ Tech Stack

- ⚛️ React 18.2
- ⚡ Vite 5.0
- 🎨 Tailwind CSS 3.3
- 🧭 React Router v6
- 🔄 Zustand 4.4
- 📡 Axios 1.6

## 📂 Important Files

- `src/routes/AppRouter.jsx` - All routes
- `src/store/authStore.js` - Auth state
- `src/services/authService.js` - Mock login logic
- `README.md` - Full documentation
- `TESTING_GUIDE.md` - Complete testing guide

## 💡 Tips

✅ All authentication is mock-based
✅ Role-based redirects work automatically  
✅ Data persists in localStorage
✅ Responsive design works on all devices
✅ All forms have validation

---

**Need Help?** Check `TESTING_GUIDE.md` for detailed testing instructions.
