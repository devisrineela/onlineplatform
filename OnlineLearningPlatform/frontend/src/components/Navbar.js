import '../styles/Navbar.css';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="site-header">
      <a className="brand" href="#/" aria-label="Learnly home">
        <span className="brand-mark">L</span>
        <span>learnly<span className="brand-period">.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#/courses">Explore</a>
        {user && <a href="#/dashboard">My learning</a>}
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <a className="nav-user" href="#/dashboard">{user.name.split(' ')[0]}</a>
            <button className="button button-outline button-small" onClick={onLogout} type="button">Log out</button>
          </>
        ) : (
          <>
            <a className="nav-login" href="#/login">Log in</a>
            <a className="button button-small" href="#/register">Get started</a>
          </>
        )}
      </div>
    </header>
  );
}
