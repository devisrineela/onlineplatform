const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/online-learning/api';

// Built-in demo data when Tomcat backend is offline
const STORAGE_KEY = 'online_learning_demo_data_v2';

const DEFAULT_DATA = {
  users: [],
  courses: [
    {
      id: 1,
      title: 'Full-Stack Web Development with React & Java',
      instructor: 'Dr. Kavita Rao',
      category: 'Development',
      level: 'Intermediate',
      duration: '12 Weeks',
      description: 'Build modern, responsive web applications from scratch using React on the frontend and Java Spring/Servlets with MySQL on the backend.',
      lessons: [
        { id: 101, title: 'Introduction to Modern Web Architecture', duration: '18 mins' },
        { id: 102, title: 'React Components, Props & State', duration: '35 mins' },
        { id: 103, title: 'Connecting Frontend to REST APIs', duration: '42 mins' }
      ]
    },
    {
      id: 2,
      title: 'Data Structures & Algorithms in Java',
      instructor: 'Prof. Arjun Mehta',
      category: 'Computer Science',
      level: 'Beginner',
      duration: '8 Weeks',
      description: 'Master arrays, linked lists, trees, graphs, and dynamic programming with practical coding problems and interview prep.',
      lessons: [
        { id: 201, title: 'Time & Space Complexity (Big O)', duration: '22 mins' },
        { id: 202, title: 'Arrays, Strings & HashMaps', duration: '40 mins' },
        { id: 203, title: 'Trees & Graph Traversal', duration: '50 mins' }
      ]
    },
    {
      id: 3,
      title: 'UI/UX Design Essentials',
      instructor: 'Meera Nair',
      category: 'Design',
      level: 'Beginner',
      duration: '6 Weeks',
      description: 'Learn typography, color theory, wireframing, and prototyping to design intuitive, user-friendly digital products.',
      lessons: [
        { id: 301, title: 'Principles of Visual Hierarchy', duration: '25 mins' },
        { id: 302, title: 'Designing Accessible Forms & Navigation', duration: '30 mins' }
      ]
    },
    {
      id: 4,
      title: 'Database Design & SQL Mastery',
      instructor: 'Vikram Desai',
      category: 'Data',
      level: 'Intermediate',
      duration: '5 Weeks',
      description: 'Understand relational modeling, normalization, indexing, and writing efficient SQL queries for real-world apps.',
      lessons: [
        { id: 401, title: 'ER Diagrams & Normalization', duration: '28 mins' },
        { id: 402, title: 'Joins, Subqueries & Aggregations', duration: '38 mins' }
      ]
    }
  ],
  enrollments: [],
  progress: []
};

function getMockStore() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
  return JSON.parse(saved);
}

function saveMockStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function handleMockRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : null;
  const store = getMockStore();

  // Users
  if (path === '/users/register' && method === 'POST') {
    const existing = store.users.find((u) => u.email.toLowerCase() === body.email.toLowerCase());
    if (existing) throw new Error('An account with this email already exists.');
    const newUser = { id: Date.now(), role: 'STUDENT', ...body };
    store.users.push(newUser);
    saveMockStore(store);
    return newUser;
  }
  if (path === '/users/login' && method === 'POST') {
    const existing = store.users.find((u) => u.email.toLowerCase() === body.email.toLowerCase());
    if (existing) {
      if (existing.password && existing.password !== body.password) {
        throw new Error('Invalid email or password.');
      }
      return existing;
    }
    // Create a clean fresh account on first login so reviewers can test immediately
    const freshUser = {
      id: Date.now(),
      name: body.email.split('@')[0],
      email: body.email,
      password: body.password,
      role: 'STUDENT'
    };
    store.users.push(freshUser);
    saveMockStore(store);
    return freshUser;
  }
  if (path.startsWith('/users/') && method === 'GET') {
    const id = Number(path.split('/').pop());
    return store.users.find((u) => u.id === id) || null;
  }

  // Courses
  if (path === '/courses' && method === 'GET') {
    return store.courses;
  }
  if (path === '/courses' && method === 'POST') {
    const newCourse = { id: Date.now(), lessons: [], ...body };
    store.courses.push(newCourse);
    saveMockStore(store);
    return newCourse;
  }
  if (path.startsWith('/courses/') && method === 'GET') {
    const id = Number(path.split('/').pop());
    const course = store.courses.find((c) => c.id === id);
    if (!course) throw new Error('Course not found.');
    return course;
  }

  // Enrollments
  if (path === '/enrollments' && method === 'POST') {
    const exists = store.enrollments.find(
      (e) => Number(e.userId) === Number(body.userId) && Number(e.courseId) === Number(body.courseId)
    );
    if (exists) return exists;
    const newEnrollment = {
      id: Date.now(),
      userId: Number(body.userId),
      courseId: Number(body.courseId),
      enrolledAt: new Date().toISOString().split('T')[0]
    };
    store.enrollments.push(newEnrollment);
    saveMockStore(store);
    return newEnrollment;
  }
  if (path.startsWith('/enrollments/user/') && method === 'GET') {
    const userId = Number(path.split('/').pop());
    return store.enrollments.filter((e) => Number(e.userId) === userId);
  }

  // Progress
  if (path.startsWith('/progress/') && method === 'GET') {
    const userId = Number(path.split('/').pop());
    return store.progress.filter((p) => Number(p.userId) === userId);
  }
  if (path === '/progress' && method === 'POST') {
    const idx = store.progress.findIndex(
      (p) => Number(p.userId) === Number(body.userId) && Number(p.courseId) === Number(body.courseId) && Number(p.lessonId) === Number(body.lessonId)
    );
    if (idx >= 0) {
      store.progress[idx] = { ...store.progress[idx], ...body };
    } else {
      store.progress.push({ id: Date.now(), ...body });
    }
    saveMockStore(store);
    return body;
  }

  return null;
}

async function request(path, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
    const body = response.status === 204 ? null : await response.json();
    if (!response.ok) {
      throw new Error(body?.error || `Request failed with status ${response.status}.`);
    }
    return body;
  } catch (error) {
    // If Tomcat is unreachable (e.g. on Netlify), fall back to local demo data
    if (error instanceof TypeError) {
      return handleMockRequest(path, options);
    }
    throw error;
  }
}

export const api = {
  register: (details) => request('/users/register', { method: 'POST', body: JSON.stringify(details) }),
  login: (credentials) => request('/users/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getUser: (id) => request(`/users/${id}`),
  getCourses: () => request('/courses'),
  getCourse: (id) => request(`/courses/${id}`),
  addCourse: (course) => request('/courses', { method: 'POST', body: JSON.stringify(course) }),
  enroll: (userId, courseId) => request('/enrollments', {
    method: 'POST',
    body: JSON.stringify({ userId, courseId }),
  }),
  getEnrollments: (userId) => request(`/enrollments/user/${userId}`),
  getProgress: (userId) => request(`/progress/${userId}`),
  saveProgress: (progress) => request('/progress', { method: 'POST', body: JSON.stringify(progress) }),
};
