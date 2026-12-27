import { CaseDialog } from "./CaseDialog";

export function AboutSection({ onClose }) {
  return (
    <CaseDialog title="About me" onClose={onClose}>
      <div id="about">
        <h3>Software Engineering &amp; AI-Assisted Development</h3>
        <p>I build web applications from frontend to backend, working with Java, Ruby, JavaScript, Typescript, React, Next.js. My experience spans responsive web design, RESTful API development, database management, and AI integration. I enjoy solving problems, exploring modern technologies, and creating practical, user-centered software solutions.</p>
        <h3>My journey as a developer</h3>
        <p>My journey into software development began with a curiosity about how technology works and a desire to build solutions that make everyday tasks easier. I completed a Full-Stack Web Development bootcamp and TESDA Programming (Java) NC III training, which strengthened my foundation in programming and application development.</p>
        <p>I am currently working as an intern, gaining hands-on industry experience, expanding my technical knowledge, and developing my professional skills in a collaborative environment. Alongside my internship, I continue to build personal projects, explore modern technologies, and develop AI-powered applications. I am committed to continuous learning, writing clean and maintainable code, and delivering practical solutions. I look forward to pursuing a full-time opportunity where I can contribute my skills and grow as a software developer.</p>
        <h3>Full-Stack Development</h3>
        <p>Building complete web applications, from responsive user interfaces to backend services, APIs, and database management.</p>
        <h3>AI & Automation</h3>
        <p>Exploring artificial intelligence and integrating AI-powered features to simplify tasks and improve application functionality.</p>
        <h3>Problem-Solving & Collaboration</h3>
        <p>Breaking down complex problems, debugging applications, and collaborating with others to develop reliable software solutions.</p>
        <div className="actions">
          <a href="#contact" className="action primary" onClick={onClose}>Get in touch</a>
          <a className="action" href="/resume/Sarah_Bustinera_CV.pdf" download>Download CV</a>
        </div>
      </div>
    </CaseDialog>
  );
}
