import { useState, useEffect } from "react";
import javascript from "./images/java-script.png";
import java from "./images/java.png";
import reactLogo from "./images/science.png";
import nodejs from "./images/nodejs.png";
import springboot from "./images/icons8-spring-boot-500.png";
import expressjs from "./images/icons8-express-js-144.png";
import tensorflow from "./images/TensorFlow.png";

function App() {
  const sections = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "connect", label: "Connect" },
  ];

  const typingText = "I'm a Web Developer";
  const typingSpeed = 100;
  const blinkSpeed = 500;

  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    let typingInterval;
    let blinkInterval;

    typingInterval = setInterval(() => {
      setDisplayedText(typingText.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex === typingText.length) {
        clearInterval(typingInterval);
        blinkInterval = setInterval(() => {
          setShowCursor((prev) => !prev);
        }, blinkSpeed);
      }
    }, typingSpeed);

    return () => {
      clearInterval(typingInterval);
      clearInterval(blinkInterval);
    };
  }, []);

  const projects = [
    {
      title: "QuickStay - Hotel Booking Platform",
      description:
        "Full functional hotel booking platform with admin panel, Stripe payments, Cloudinary image storage, and email notifications.",
      github: "https://github.com/Anujanthwal-dotcom/QuickStay-hotel-booking.git",
      live: "https://quickstay-six-theta.vercel.app/",
    },
    {
      title: "WhatMatters - Task Management App",
      description:
        "To-do list app with JWT-based login, CRUD operations, Redux state management, and responsive UI.",
      github: "https://github.com/Anujanthwal-dotcom/WhatMatters.git",
      live: "https://what-matters-frontend.vercel.app/",
    },
    {
      title: "PhantomDrop - Code Based File Sharing",
      description:
        "Secure file sharing with 8-digit codes, AES encryption, rate limiting, and delete-after-download feature.",
      github: "https://github.com/Anujanthwal-dotcom/WhatMatters.git",
      live: "https://what-matters-frontend.vercel.app/",
    },
    {
      title: "NIROG AI - Healthcare Management App",
      description:
        "Built in a hackathon: patient dashboards, nearby hospital search, AI assistant, and appointment tracking.",
      github: "https://github.com/Anujanthwal-dotcom/UTKARSH-FE.git",
      live: "#",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-r from-blue-500 to-purple-700 min-h-screen text-white scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/10 shadow-lg">
        <div className="flex justify-center items-center py-4">
          <ul className="flex space-x-8">
            {sections.map((section) => (
              <li
                key={section.id}
                className="cursor-pointer hover:text-gray-200 font-semibold transition-colors"
              >
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center h-screen text-center px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-500">
          Anuj Anthwal
        </h1>
        <h1 className="text-2xl md:text-3xl font-mono flex items-center justify-center h-10">
          {displayedText}
          <span
            className={`border-r-2 border-white ml-1 transition-opacity duration-200 ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
            style={{ width: "1ch", height: "1em" }}
          ></span>
        </h1>
      </section>

      {/* About */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white/10 to-white/5 py-20 px-4"
      >
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl px-8 md:px-12 py-10 max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-white/90 leading-relaxed">
            I am a passionate web developer with a love for creating dynamic and
            responsive applications. I enjoy solving complex problems and
            building projects from scratch with clean, maintainable code.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="min-h-screen flex flex-col items-center justify-center py-20 bg-gradient-to-tl from-purple-700/10 to-blue-500/10 px-4"
      >
        <h2 className="text-4xl font-bold mb-12">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl w-full">
          <SkillCard
            title="Programming Languages"
            skills={[
              { icon: javascript, name: "JavaScript" },
              { icon: java, name: "Java" },
            ]}
          />
          <SkillCard title="Frontend" skills={[{ icon: reactLogo, name: "React" }]} />
          <SkillCard
            title="Backend"
            skills={[
              { icon: nodejs, name: "Node.js" },
              { icon: springboot, name: "Spring Boot" },
              { icon: expressjs, name: "Express.js" },
            ]}
          />
          <SkillCard
            title="Machine Learning"
            skills={[{ icon: tensorflow, name: "TensorFlow" }]}
          />
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-20 bg-gradient-to-br from-blue-500/10 to-purple-700/10 w-full flex flex-col items-center px-4"
      >
        <h2 className="text-4xl font-bold mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
          {projects.map((p, idx) => (
            <div
              key={idx}
              className="bg-white/80 text-gray-900 rounded-2xl shadow-xl p-6 flex flex-col hover:scale-[1.02] transition-all"
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-700 mt-2 flex-1">{p.description}</p>
              <div className="flex gap-4 mt-4">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  GitHub
                </a>
                {p.live !== "#" && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section
        id="connect"
        className="py-20 bg-gray-100 text-gray-900 w-full flex flex-col items-center px-4"
      >
        <h2 className="text-4xl font-bold mb-6">Connect</h2>
        <p className="text-lg text-center max-w-2xl mb-8">
          Always open to discussing new projects, ideas, or opportunities.
          Let’s build something great together.
        </p>
        <div className="flex gap-6">
          <a
            href="mailto:anujanthwal@example.com"
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/anujanthwal/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/anujanthwal"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-600"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

function SkillCard({ title, skills }) {
  return (
    <div className="flex flex-col bg-white/80 text-gray-900 rounded-2xl shadow-xl p-8 items-center transition-transform hover:scale-105">
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <div className="flex flex-wrap gap-6 justify-center items-center">
        {skills.map((skill, i) => (
          <div key={i} className="flex flex-col items-center">
            <img
              src={skill.icon}
              alt={skill.name}
              className="h-16 w-16 object-contain mb-2"
            />
            <span className="text-sm font-medium">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
