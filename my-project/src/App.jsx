import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
function StudentCard() {
  return (
    <div className="card student-card">
      <div className="card-glow"></div>
 
      <div className="avatar-ring">
        <div className="avatar student-avatar">
          <span className="avatar-initials">AK</span>
        </div>
      </div>
 
      <div className="badge student-badge">Student</div>
 
      <h2 className="card-name">Ali Khan</h2>
 
      <div className="card-meta">
        <p className="meta-course">BSc Web Development</p>
        <p className="meta-institute">FAST National University</p>
      </div>
 
      <div className="divider"></div>
 
      <p className="card-intro">
        Passionate about building modern, interactive web experiences. Currently
        exploring React, component architecture, and clean UI design. Always
        curious, always shipping.
      </p>
 
      <button className="btn btn-student">
        <span>Contact Me</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  );
}
 
function TeacherCard() {
  return (
    <div className="card teacher-card">
      <div className="card-glow teacher-glow"></div>
 
      <div className="avatar-ring teacher-ring">
        <div className="avatar teacher-avatar">
          <span className="avatar-initials">SR</span>
        </div>
      </div>
 
      <div className="badge teacher-badge">Instructor</div>
 
      <h2 className="card-name">Sarah Raza</h2>
 
      <div className="card-meta">
        <p className="meta-course">Web Technologies & React</p>
        <p className="meta-institute">8 Years of Experience</p>
      </div>
 
      <div className="divider teacher-divider"></div>
 
      <p className="card-intro">
        Award-winning educator known for hands-on teaching and real-world
        project guidance. Specializes in frontend development, JavaScript
        architecture, and mentoring the next generation of developers.
      </p>
 
      <button className="btn btn-teacher">
        <span>Contact Me</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  );
}
 
function App() {
  return (
    <div className="app">
      <div className="page-bg"></div>
      <div className="page-noise"></div>
 
      <header className="page-header">
        <p className="header-label">Profile Cards</p>
        <h1 className="header-title">Meet the Team</h1>
      </header>
 
      <main className="cards-container">
        <StudentCard />
        <TeacherCard />
      </main>
    </div>
  );
}
 
export default App;
