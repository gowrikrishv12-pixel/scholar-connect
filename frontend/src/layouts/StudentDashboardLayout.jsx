import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import StudentSidebar from '../components/dashboard/StudentSidebar'
import TrackApplicationPrompt from '../components/applications/TrackApplicationPrompt'

function StudentDashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return <div className="student-layout"><StudentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /><div className="student-main"><DashboardHeader onMenuOpen={() => setSidebarOpen(true)} /><TrackApplicationPrompt />{children || <Outlet />}</div></div>
}

export default StudentDashboardLayout
