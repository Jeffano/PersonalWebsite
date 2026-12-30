import About from "../apps/About";
import Projects from "../apps/Projects";
import Skills from "../apps/Skills";
import Experience from "../apps/Experience";
import Education from "../apps/Education";
import Contact from "../apps/Contact";
import Terminal from "../apps/Terminal";

// Dock order. width/height are the default window size; dx/dy shift it from center
// so windows opened together do not fully cover each other.
export const APPS = [
  { id: "about", name: "About Me", Component: About, width: 740, height: 510, dx: 0, dy: 0 },
  { id: "projects", name: "Projects", Component: Projects, width: 980, height: 640, dx: -50, dy: 6 },
  { id: "skills", name: "Skills", Component: Skills, width: 800, height: 580, dx: 70, dy: -16 },
  { id: "experience", name: "Experience", Component: Experience, width: 960, height: 680, dx: 20, dy: 12 },
  { id: "education", name: "Education", Component: Education, width: 820, height: 540, dx: -80, dy: -10 },
  { id: "contact", name: "Contact", Component: Contact, width: 620, height: 500, dx: 110, dy: 24 },
  { id: "terminal", name: "Terminal", Component: Terminal, width: 680, height: 430, dx: -120, dy: 40 },
];
