const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/online-learning/api';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(`Cannot reach the learning API at ${API_BASE_URL}. Start Tomcat and deploy online-learning.war; if it is running, check CORS settings.`);
    }
    throw error;
  }
  const body = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    throw new Error(body?.error || `Request failed with status ${response.status}.`);
  }
  return body;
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
