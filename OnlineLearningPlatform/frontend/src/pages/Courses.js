import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';

export default function Courses({ user }) {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getCourses().then(setCourses).catch((requestError) => setError(requestError.message));
  }, []);
  useEffect(() => {
    if (user) api.getEnrollments(user.id).then((items) => setEnrolledIds(items.map((item) => item.courseId))).catch((requestError) => setError(requestError.message));
  }, [user]);

  const categories = useMemo(() => ['All topics', ...new Set(courses.map((course) => course.category))], [courses]);
  const filtered = courses.filter((course) => {
    const text = `${course.title} ${course.description} ${course.instructor}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (category === 'All topics' || course.category === category);
  });

  async function enroll(courseId) {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    setError('');
    setMessage('');
    try {
      await api.enroll(user.id, courseId);
      setEnrolledIds((current) => [...current, courseId]);
      setMessage('You’re enrolled! Your learning journey starts now.');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="page-container">
      <section className="page-intro"><div className="section-eyebrow">FIND YOUR NEXT THING</div><h1>A little knowledge<br /><span>goes a long way.</span></h1><p>Explore practical, thoughtfully made courses for wherever you want to go next.</p></section>
      <section className="catalog-section">
        <div className="catalog-controls">
          <label className="search-field"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search courses or instructors" aria-label="Search courses or instructors" /></label>
          <label className="filter-field"><span className="visually-hidden">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        {message && <p className="notice notice-success" role="status">{message}</p>}
        <div className="catalog-result-label">{filtered.length} {filtered.length === 1 ? 'course' : 'courses'} to explore</div>
        {filtered.length ? <div className="course-grid">{filtered.map((course) => <CourseCard course={course} key={course.id} onEnroll={enroll} enrolled={enrolledIds.includes(course.id)} />)}</div> : <div className="empty-state"><span>✳</span><h2>No courses found</h2><p>Try a different search or topic.</p></div>}
      </section>
    </main>
  );
}
