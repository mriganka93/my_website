import { useState, useEffect } from "react";
import "./index.css";
import Blogs from "./sections/Blogs";
import About from "./sections/About";
import Contact from "./sections/Contact";
import BlogPost from "./sections/BlogPost";
import blogData from "./data/blogData.json"; // ← Make sure this path is correct
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function App() {
  const [active, setActive] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);

  const navItems = ["home", "about", "projects", "blog", "contact"];

  // Vite automatically gives us the correct base path
  // In production it becomes "/my_website/"
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, ""); // remove trailing slash

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  // ========== IMPORTANT: Restore page/post from URL on load ==========
useEffect(() => {
  // Support both normal path and hash-based fallback
  let path = window.location.hash 
    ? window.location.hash.slice(1)           // remove the #
    : window.location.pathname;

  // Remove base path if present
  if (path.startsWith('/my_website')) {
    path = path.replace('/my_website', '');
  }

  path = path.replace(/\/$/, '') || '/';

  if (path.startsWith('/blog/')) {
    const slug = path.split('/blog/')[1];
    const foundPost = blogData.find((p) => p.slug === slug);
    if (foundPost) {
      setCurrentBlog(foundPost);
      setActive('blogpost');
    }
  } else if (path === '/about') {
    setActive('about');
  } else if (path === '/projects') {
    setActive('projects');
  } else if (path === '/blog') {
    setActive('blog');
  } else if (path === '/contact') {
    setActive('contact');
  } else {
    setActive('home');
  }
}, []);
  // Helper to update the browser URL without reloading
  const updateURL = (path) => {
    const fullPath = path === "/" ? basePath + "/" : `${basePath}${path}`;
    window.history.pushState({}, "", fullPath);
  };

  const handleNavClick = (item) => {
    setActive(item);
    setIsMenuOpen(false);
    setCurrentBlog(null);

    // Update URL so sharing works
    if (item === "home") {
      updateURL("/");
    } else {
      updateURL(`/${item}`);
    }
  };

  const openBlog = (post) => {
    setCurrentBlog(post);
    setActive("blogpost");
    // This is the key line that makes the shareable link work
    updateURL(`/blog/${post.slug}`);
  };

  return (
    <div className="app">
      {/* BLUE NAVBAR - BlogPost page pe hide rahega */}
      {active !== "blogpost" && (
        <header className="navbar">
          <div className="logo">
            <h1>MRIGANKA SAIKIA</h1>
          </div>
          <button
            className="hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
          <nav className="nav-links">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={active === item ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </nav>
          {isMenuOpen && (
            <nav className="mobile-menu">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className={active === item ? "active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              ))}
            </nav>
          )}
        </header>
      )}
      <div className="nav-line"></div>

      {/* PAGE CONTENT */}
      <div className="page-wrapper">
        {active === "home" && (
          <section className="page">
            <main className="hero">
              <div className="hero-banner">
                <div className="hero-content">
                  <h1>MRIGANKA SAIKIA</h1>
                  <div className="white-line"></div>
                  <p className="hero-intro">
                    Software & Data Engineer with expertise in backend systems,
                    databases, and analytics
                  </p>
                  <button
                    className="about-me-btn"
                    onClick={() => handleNavClick("about")}
                  >
                    About Me
                  </button>
                </div>
              </div>
            </main>

            {/* Currently Exploring - White Card */}
            <section className="currently-exploring">
              <div className="section-container">
                <div className="exploring-card">
                  <h2 className="exploring-title">Currently Exploring</h2>
                  <ul className="exploring-list">
                    <li>Developing an Android Application for a Heart Health Monitoring System.</li>
                    <li>
                      Build and Launch my personal website. You're looking at it
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </section>
        )}

        {active === "about" && (
          <section className="page" id="about">
            <About />
          </section>
        )}

        {active === "projects" && (
          <section className="page">
            <main className="hero">
              <h2>Coming Soon</h2>
              <p>Stay tuned for more updates</p>
            </main>
          </section>
        )}

        {active === "blog" && (
          <section className="page">
            <Blogs openBlog={openBlog} />
          </section>
        )}

        {active === "blogpost" && currentBlog && (
          <BlogPost
            post={currentBlog}
            onBack={() => {
              updateURL("/blog");
              setActive("blog");
              setCurrentBlog(null);
            }}
          />
        )}

        {active === "contact" && (
          <section className="page" id="contact">
            <Contact />
          </section>
        )}
      </div>

      {/* FOOTER */}
      
{/* FOOTER */}
<footer className="footer">
  <div className="footer-content">
    <div className="footer-left">
      <p>© {new Date().getFullYear()} Mriganka Saikia</p>
      <p>Built with React JS • Designed & Developed by Mriganka Saikia</p>
    </div>

  
<div className="footer-social">
  <p>Follow Me On</p>

  <div className="social-icons">
    <a
      href="https://github.com/YOUR_GITHUB_USERNAME"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
    >
      <FaGithub />
    </a>

    <a
      href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
    >
      <FaLinkedin />
    </a>

    <a
      href="https://x.com/YOUR_X_USERNAME"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="X"
    >
      <FaXTwitter />
    </a>
  </div>
</div>

  </div>
</footer>

    </div>
  );
}

export default App;