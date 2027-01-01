import { useEffect } from "react";
import usePortfolioEffects from "./usePortfolioEffects";

export default function App() {
  usePortfolioEffects();
  return (
    <>
<nav><div className="w"><b>Navadeepak C</b><div><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a><button id="theme" type="button">Change theme</button></div></div></nav>

<section className="w hero">
<div>
<p>Open to full-time roles · Erode, Tamil Nadu</p>
<h1>Navadeepak</h1>
<h3>Full-Stack Developer</h3>
<p>I build healthcare and business web applications with React, Node.js, Express and MongoDB, and work with Java, Spring Boot and PostgreSQL.</p>
<div className="btns"><a className="btn main" href="#projects">View my projects</a><a className="btn" href="#contact">Contact me</a></div>
</div>
<canvas id="orb" aria-hidden="true"></canvas>
</section>



<section className="w" id="about">
<h2>About <em>me</em></h2>
<div className="card"><p>I’m a MERN stack developer with 2+ years of experience. I currently work at Cloudoplus on healthcare and HRMS features, including an AI Medical Scribe that turns speech into structured clinical notes for doctors to review.</p><p>I hold a B.Tech in Information Technology from VSB Engineering College, Karur (2024).</p></div>
</section>

<section className="w" id="skills">
<h2>Stack &amp; <em>tools</em></h2>
<div className="grid">
<div className="card"><h3>Frontend</h3><div className="tags"><span>React.js</span><span>JavaScript (ES6+)</span><span>HTML5</span><span>CSS3</span><span>Tailwind CSS</span><span>Ant Design</span></div></div>
<div className="card"><h3>Backend</h3><div className="tags"><span>Node.js</span><span>Express.js</span><span>Java</span><span>Spring Boot</span><span>REST APIs</span></div></div>
<div className="card"><h3>Database</h3><div className="tags"><span>MongoDB</span><span>Mongoose</span><span>SQL</span><span>PostgreSQL</span></div></div>
<div className="card"><h3>AI and real-time</h3><div className="tags"><span>AI integration</span><span>Whisper</span><span>Ollama</span><span>Local LLMs</span><span>WebSockets</span></div></div>
<div className="card"><h3>Tools and deployment</h3><div className="tags"><span>Git</span><span>GitHub</span><span>Postman</span><span>Axios</span><span>Linux / Ubuntu</span><span>Nginx</span><span>PM2</span><span>VPS hosting</span></div></div>
</div>
</section>

<section className="w" id="projects">
<h2>Selected <em>work</em></h2>
<div className="grid">
<article className="card"><h3>Physician Clinic Management (PHN)</h3><p>AI-powered clinic system with separate Master, Doctor and Receptionist access and real-time updates. Built in two backend versions: Node with MongoDB, then Spring Boot with PostgreSQL.</p><div className="tags"><span>React</span><span>Node.js</span><span>Spring Boot</span><span>Whisper</span><span>Ollama</span><span>WebSockets</span></div></article>
<article className="card"><h3>Dental Clinic Management (DHN)</h3><p>Multi-clinic system for patient registration, appointments, treatment records and dental charting, billing and inventory, with role-based access.</p><div className="tags"><span>React</span><span>Tailwind CSS</span><span>Node.js</span><span>Express</span><span>MongoDB</span></div></article>
<article className="card"><h3>Human Resource Management (HRMS)</h3><p>Employee, attendance, leave and payroll workflows with role-based features for Admin, HR and Employee users.</p><div className="tags"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span></div></article>
</div>
</section>

<section className="w" id="experience">
<h2>Where I’ve <em>worked</em></h2>
<div className="job"><h3>Software Developer, Cloudoplus</h3><p>December 2025 to present</p><ul><li>Develop healthcare and HRMS features across frontend and backend.</li><li>Build reusable React components and REST API workflows.</li><li>Contribute to the second-version PHN backend in Spring Boot and PostgreSQL.</li><li>Integrate Whisper and Ollama for AI-generated clinical notes.</li><li>Implement WebSocket communication and support VPS deployments with Nginx and PM2.</li></ul></div>
<div className="job"><h3>Software Developer, Quantum Sharq Innovative Solutions</h3><p>July 2024 to December 2025</p><ul><li>Built web features with React and reusable UI components.</li><li>Connected frontends to REST APIs with Axios and supported Node.js backends.</li><li>Implemented CRUD features, fixed issues and supported ongoing development.</li></ul></div>
</section>

<section className="w" id="contact">
<h2>Let’s work <em>together</em></h2>
<div className="grid">
<div className="card"><h3>Reach me</h3><p><a href="mailto:navadeepakaswin007@gmail.com">navadeepakaswin007@gmail.com</a><br /><a href="tel:+917603857110">+91 76038 57110</a></p><div className="btns"><a className="btn" href="https://github.com/navadeepak" target="_blank" rel="noopener">GitHub</a></div></div>
<div className="card"><input id="s" aria-label="Subject" placeholder="Subject" /><textarea id="m" aria-label="Message" rows={4} placeholder="Your message"></textarea><a className="btn main" id="send" href="mailto:navadeepakaswin007@gmail.com">Write email</a></div>
</div>
</section>
<footer>Navadeepak C · Erode, Tamil Nadu</footer>
    </>
  );
}
