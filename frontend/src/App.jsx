import PublicLayout from './layouts/PublicLayout'
import HomePage from './pages/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import StudentDashboardLayout from './layouts/StudentDashboardLayout'
import StudentDashboardPage from './pages/StudentDashboardPage'
import StudentProfilePage from './pages/StudentProfilePage'
import ScholarshipsPage from './pages/ScholarshipsPage'
import ScholarshipDetailsPlaceholderPage from './pages/ScholarshipDetailsPlaceholderPage'
import SchemesPage from './pages/SchemesPage'
import SchemeDetailsPage from './pages/SchemeDetailsPage'
import CollegeScholarshipsPage from './pages/CollegeScholarshipsPage'
import CollegeScholarshipDetailsPage from './pages/CollegeScholarshipDetailsPage'
import SavedOpportunitiesPage from './pages/SavedOpportunitiesPage'
import RemindersPage from './pages/RemindersPage'
import './App.css'
import './schemes.css'
import './collegeScholarships.css'
import './savedReminders.css'
import ApplicationsPage from './pages/ApplicationsPage'
import ApplicationDetailsPage from './pages/ApplicationDetailsPage'
import './applications.css'
import ScholarBotPage from './pages/ScholarBotPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminScholarshipsPage from './pages/AdminScholarshipsPage'
import AdminSchemesPage from './pages/AdminSchemesPage'
import AdminCollegeScholarshipsPage from './pages/AdminCollegeScholarshipsPage'
import AdminOpportunityFormPage from './pages/AdminOpportunityFormPage'
import AdminCollegesPage from './pages/AdminCollegesPage'
import AdminApplicationsPage from './pages/AdminApplicationsPage'
import AdminSettingsPage from './pages/AdminSettingsPage'
import './admin.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/scholarships" element={<StudentDashboardLayout />}>
          <Route index element={<ScholarshipsPage />} />
        </Route>
        <Route path="/scholarships/:id" element={<ScholarshipDetailsPlaceholderPage />} />
        <Route path="/schemes" element={<StudentDashboardLayout />}>
          <Route index element={<SchemesPage />} />
        </Route>
        <Route path="/schemes/:id" element={<SchemeDetailsPage />} />
        <Route path="/college-scholarships" element={<StudentDashboardLayout />}>
          <Route index element={<CollegeScholarshipsPage />} />
        </Route>
        <Route path="/college-scholarships/:id" element={<CollegeScholarshipDetailsPage />} />
        <Route path="/student" element={<StudentDashboardLayout />}>
          <Route path="dashboard" element={<StudentDashboardPage />} />
          <Route path="profile" element={<StudentProfilePage />} />
        </Route>
        <Route path="/student/saved" element={<SavedOpportunitiesPage />} />
        <Route path="/student/reminders" element={<RemindersPage />} />
        <Route path="/student/applications" element={<ApplicationsPage />} />
        <Route path="/student/applications/:id" element={<ApplicationDetailsPage />} />
        <Route path="/student/scholarbot" element={<ScholarBotPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/scholarships" element={<AdminScholarshipsPage />} />
        <Route path="/admin/schemes" element={<AdminSchemesPage />} />
        <Route path="/admin/college-scholarships" element={<AdminCollegeScholarshipsPage />} />
        <Route path="/admin/opportunities/new" element={<AdminOpportunityFormPage />} />
        <Route path="/admin/opportunities/:id/edit" element={<AdminOpportunityFormPage />} />
        <Route path="/admin/colleges" element={<AdminCollegesPage />} />
        <Route path="/admin/applications" element={<AdminApplicationsPage />} />
        <Route path="/admin/settings" element={<AdminSettingsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
