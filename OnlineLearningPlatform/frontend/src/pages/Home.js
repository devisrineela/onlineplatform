import { useEffect, useState } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    api.getCourses().then((items) => setCourses(items.slice(0, 3))).catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="section-eyebrow"><span className="eyebrow-line" /> LEARN AT YOUR OWN PACE</div>
          <h1>Small steps.<br /><span>Big possibilities.</span></h1>
          <p>Build skills that move you forward. Learn from people who love what they do, one practical lesson at a time.</p>
          <div className="hero-actions"><a className="button" href="#/courses">Browse courses <span aria-hidden="true">→</span></a><a className="hero-secondary" href="#/register">Start learning free</a></div>
          <div className="hero-note"><span className="avatar-stack"><i>M</i><i>A</i><i>J</i></span><span>Join a community of curious learners</span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration of a person learning online">
          <div className="hero-visual-top"><span>YOUR NEXT CHAPTER</span><span>✳</span></div>
          <div className="hero-illustration">
            <div className="sun-shape" />
            <div className="plant plant-one">⌁</div>
            <div className="learning-card"><span className="learning-icon">✳</span><span>Keep going.<br /><strong>You’re doing great.</strong></span></div>
            <div className="person-head" /><div className="person-body" /><div className="person-laptop">L</div>
          </div>
          <div className="hero-visual-bottom"><span>Curiosity looks good on you.</span><span>01 / 04</span></div>
        </div>
        <div className="hero-decoration">✳</div>
      </section>
      <section className="home-feature-strip">
        <span>Thoughtful courses</span><span>·</span><span>Real-world skills</span><span>·</span><span>Made for your pace</span>
      </section>
      <section className="section-container featured-section">
        <div className="section-heading">
          <div><div className="section-eyebrow">A GOOD PLACE TO BEGIN</div><h2>Popular right now<span className="brand-period">.</span></h2></div>
          <a className="text-link" href="#/courses">Explore all courses <span aria-hidden="true">→</span></a>
        </div>
        {error ? <p className="notice notice-error">{error} Make sure the backend is running.</p> : (
          <div className="course-grid">{courses.map((course) => <CourseCard course={course} key={course.id} />)}</div>
        )}
      </section>
      <section className="closing-banner">
        <div><div className="section-eyebrow">YOUR JOURNEY STARTS HERE</div><h2>There’s more in you.<br />Let’s find it.</h2></div>
        <a className="button button-light" href="#/register">Find your next course <span aria-hidden="true">→</span></a>
      </section>
    </main>
  );
}
