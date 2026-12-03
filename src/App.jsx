import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        MAHEEN . SHAHAB
      </NavLink>
      <nav>
        <NavLink to="/" end>
          HOME
        </NavLink>
        <NavLink to="/about">ABOUT US</NavLink>
        <NavLink to="/contact">CONTACT US</NavLink>
        <button
          type="button"
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ LIGHT" : "☾ DARK"}
        </button>
      </nav>
    </header>
  );
}

function Home() {
  const roles = [
    "FULL-STACK WEB DEVELOPER",
    "FRONTEND & BACKEND CREATOR",
    "MODERN WEB BUILDER",
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && text === currentRole) speed = 1800;
    else if (isDeleting && text === "") speed = 400;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText((prev) =>
          isDeleting
            ? currentRole.substring(0, prev.length - 1)
            : currentRole.substring(0, prev.length + 1),
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <main className="home-hero">
      <p className="subtitle" style={{ minHeight: "20px" }}>
        {text}
      </p>
      <h1>Maheen Shahab</h1>
      <p>
        Building complete, scalable full-stack web applications — from proof of
        concept to implementation.
      </p>
    </main>
  );
}

function About() {
  const [selectedSkill, setSelectedSkill] = useState(
    "Click any skill above to see how I use it.",
  );

  const skillDetails = {
    "C++": "C++: Object-oriented programming & problem solving.",
    C: "C: Foundational systems programming & logic.",
    Python: "Python: Backend scripting & clean data workflows.",
    Java: "Java: Structured application architecture.",
    HTML: "HTML: Semantic, accessible web structure.",
    CSS: "CSS: Responsive layouts & modern styling.",
    JavaScript: "JavaScript: Dynamic front-end interactivity.",
    React: "React: Component-based web interfaces.",
    "Node.js": "Node.js: Fast server-side JavaScript APIs.",
    MySQL: "MySQL: Relational database design & SQL queries.",
  };

  return (
    <main className="split-container">
      <div className="left-side">
        <p className="subtitle">FULL-STACK WEB DEVELOPER</p>
        <h1>Building Complete Web Solutions.</h1>
        <p>
          I'm Maheen Shahab — focused on responsive front-end design, scalable
          back-end logic, and clean databases.
        </p>
      </div>

      <div className="card-box">
        <h2>LANGUAGES</h2>
        <ul>
          {["C++", "C", "Python", "Java"].map((item) => (
            <li key={item} onClick={() => setSelectedSkill(skillDetails[item])}>
              {item}
            </li>
          ))}
        </ul>

        <h2>WEB DEVELOPMENT</h2>
        <ul>
          {["HTML", "CSS", "JavaScript", "React", "Node.js"].map((item) => (
            <li key={item} onClick={() => setSelectedSkill(skillDetails[item])}>
              {item}
            </li>
          ))}
        </ul>

        <h2>DATABASE</h2>
        <ul>
          <li onClick={() => setSelectedSkill(skillDetails["MySQL"])}>MySQL</li>
        </ul>

        <p className="skill-note">{selectedSkill}</p>
      </div>
    </main>
  );
}

// CONTACT PAGE WITH FULL MYSQL CRUD OPERATIONS
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [inquiries, setInquiries] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/inquiries";

  // READ: Fetch all inquiries from MySQL
  const fetchInquiries = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (Array.isArray(data)) setInquiries(data);
    } catch (err) {
      console.error("Failed to fetch inquiries:", err);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // CREATE: Save new inquiry to MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      setName("");
      setEmail("");
      setMessage("");
      fetchInquiries();
    } catch (err) {
      alert("Make sure your Node backend (node server.js) is running!");
    }
  };

  // UPDATE: Edit an inquiry in MySQL
  const handleUpdate = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: editText }),
    });
    setEditingId(null);
    fetchInquiries();
  };

  // DELETE: Delete an inquiry from MySQL
  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchInquiries();
  };

  return (
    <main className="split-container" style={{ alignItems: "flex-start" }}>
      <div className="left-side">
        <h1>Let’s turn ideas into production.</h1>
        <p>Based in Quetta, Pakistan • Open for Internships & Projects</p>

        <a href="mailto:MaheenShahab2004@gmail.com" className="info-box">
          <strong>EMAIL:</strong> MaheenShahab2004@gmail.com
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="info-box"
        >
          <strong>GITHUB:</strong> maheenshahab2004.github.com
        </a>

        {/* LIVE DATABASE INQUIRIES LIST (READ, UPDATE, DELETE) */}
        <div style={{ marginTop: "30px" }}>
          <h2
            style={{ fontSize: "12px", letterSpacing: "2px", color: "#78624a" }}
          >
            SAVED DATABASE INQUIRIES ({inquiries.length})
          </h2>
          {inquiries.map((item) => (
            <div
              key={item.id}
              className="info-box"
              style={{ marginTop: "10px" }}
            >
              <strong>
                {item.name} ({item.email})
              </strong>
              {editingId === item.id ? (
                <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{ padding: "8px", flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => handleUpdate(item.id)}
                    style={{ padding: "8px 12px" }}
                  >
                    SAVE
                  </button>
                </div>
              ) : (
                <p style={{ margin: "6px 0 10px 0", fontSize: "14px" }}>
                  {item.message}
                </p>
              )}

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(item.id);
                    setEditText(item.message);
                  }}
                  style={{ padding: "6px 12px", fontSize: "10px" }}
                >
                  EDIT
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  style={{
                    padding: "6px 12px",
                    fontSize: "10px",
                    background: "#991b1b",
                    color: "#fff",
                  }}
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-box">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            rows="4"
            placeholder="Project Details"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit">SEND INQUIRY (SAVE TO DB)</button>
        </form>
      </div>
    </main>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
