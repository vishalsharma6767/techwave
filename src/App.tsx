import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/lib/auth';
import { Toaster } from 'sonner';

// Public pages
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import TeamPage from '@/pages/TeamPage';
import EventsPage from '@/pages/EventsPage';
import ProjectsPage from '@/pages/ProjectsPage';
import BlogsPage from '@/pages/BlogsPage';
import BlogDetailPage from '@/pages/BlogDetailPage';
import ContactPage from '@/pages/ContactPage';

// Admin pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminHomepage from '@/pages/admin/AdminHomepage';
import AdminEvents from '@/pages/admin/AdminEvents';
import AdminProjects from '@/pages/admin/AdminProjects';
import AdminBlogs from '@/pages/admin/AdminBlogs';
import AdminTeam from '@/pages/admin/AdminTeam';
import AdminMessages from '@/pages/admin/AdminMessages';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:id" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/homepage" element={<AdminHomepage />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/projects" element={<AdminProjects />} />
          <Route path="/admin/blogs" element={<AdminBlogs />} />
          <Route path="/admin/team" element={<AdminTeam />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
        </Routes>
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
