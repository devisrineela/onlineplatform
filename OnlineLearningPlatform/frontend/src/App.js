import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Dashboard from './pages/Dashboard';
import MyCourses from './pages/MyCourses';

function currentRoute() {
  const path = window.location.hash.replace(/^#\/?/, '');
  const match = path.match(/^courses\/(\d+)$/);
  if (match) return { page: 'course-details', courseId: match[1] };
  return { page: path || 'home' };
}

function readSavedUser() {
  const saved = window.localStorage.getItem('learnly-user');
  if (!saved) return null;
  try {
    const user = JSON.parse(saved);
    return user && Number.isInteger(Number(user.id)) && user.name ? user : null;
  } catch {
    window.localStorage.removeItem('learnly-user');
    return null;
  }
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [user, setUser] = useState(readSavedUser);

  useEffect(() => {
    const updateRoute = () => setRoute(currentRoute());
    window.addEventListener('hashchange', updateRoute);
    if (!window.location.hash) window.location.hash = '#/';
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  function login(nextUser) {
    window.localStorage.setItem('learnly-user', JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function logout() {
    window.localStorage.removeItem('learnly-user');
    setUser(null);
    window.location.hash = '#/';
  }

  let page;
  switch (route.page) {
    case 'login':
      page = <Login onLogin={login} />;
      break;
    case 'register':
      page = <Register onLogin={login} />;
      break;
    case 'courses':
      page = <Courses user={user} />;
      break;
    case 'course-details':
      page = <CourseDetails courseId={route.courseId} user={user} />;
      break;
    case 'dashboard':
      page = user ? <Dashboard user={user} /> : <Login onLogin={login} />;
      break;
    case 'my-courses':
      page = user ? <MyCourses user={user} /> : <Login onLogin={login} />;
      break;
    default:
      page = <Home />;
  }

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={logout} />
      {page}
      <Footer />
    </div>
  );
}
