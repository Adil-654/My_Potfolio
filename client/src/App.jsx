import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Mail,
  ArrowDown,
  ExternalLink,
  Code2,
  Database,
  Server,
  Brain,
} from "lucide-react";

import "./index.css";

const projects = [
  {
    title: "MentorAI",
    description:
      "AI-powered learning platform designed to provide personalized learning guidance, coding practice, progress tracking and career assistance.",
    tech: ["React", "Node.js", "MongoDB", "AI"],
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce application with authentication, product management, shopping cart and modern responsive UI.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "#",
    live: "#",
  },
  {
    title: "AI Fashion Commerce",
    description:
      "An AI-powered clothing commerce concept that helps automate product presentation and customer interaction.",
    tech: ["React", "Express", "MongoDB", "AI"],
    github: "#",
    live: "#",
  },
];

const skills = [
  {
    icon: <Code2 size={28} />,
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Next.js",
    ],
  },

  {
    icon: <Server size={28} />,
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Authentication",
    ],
  },

  {
    icon: <Database size={28} />,
    title: "Database",
    skills: [
      "MongoDB",
      "Mongoose",
      "MySQL",
      "SQL",
    ],
  },

  {
    icon: <Brain size={28} />,
    title: "AI / ML",
    skills: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },

  {
    icon: <Code2 size={28} />,
    title: "DSA",
    skills: [
      "Arrays",
      "Strings",
      "Linked List",
      "Stack",
      "Queue",
      "Trees",
      "Hashing",
      "Binary Search",
      "Recursion",
      "Dynamic Programming",
    ],
  },
];

function MouseGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 100,
    damping: 20,
  });

  const springY = useSpring(mouseY, {
    stiffness: 100,
    damping: 20,
  });

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveMouse);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="mouse-glow"
      style={{
        left: springX,
        top: springY,
      }}
    />
  );
}
function App() {
  return (
    <>
    
          <MouseGlow />


    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo">
            <span>&lt;</span>
            Adil
            <span>/&gt;</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-button">
            Let's Talk
          </a>

        </div>
      </nav>


      {/* ================= HERO ================= */}

      <section id="home" className="hero section">

<div className="hero-background">
  <div className="orb orb-one"></div>
  <div className="orb orb-two"></div>
  <div className="orb orb-three"></div>
</div>

<div className="grid-background"></div>
        <div className="hero-container">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="available">
              <span></span>
              Available for opportunities
            </div>

            <p className="hero-small">
              Hi, I'm
            </p>

            <h1>
              Adil <span>Ahmad</span>
            </h1>

           <motion.h2
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.7 }}
>
  Full Stack <span>MERN Developer</span>
</motion.h2>

            <p className="hero-description">
              I build scalable web applications, AI-powered products and
              modern digital experiences using JavaScript, React, Node.js,
              MongoDB and emerging AI technologies.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="primary-button">
                View My Work
                <ArrowDown size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>

            </div>

            <div className="social-links">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <span className="social-icon">
                  GH
                </span>
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <span className="social-icon">
                  in
                </span>
              </a>

              <a
                href="mailto:yourmail@example.com"
                aria-label="Email"
              >
                <Mail size={21} />
              </a>

            </div>

          </motion.div>


          {/* CODE CARD */}

         <motion.div
  className="hero-card-wrapper"
  initial={{ opacity: 0, scale: 0.7, rotateY: -25 }}
  animate={{
    opacity: 1,
    scale: 1,
    rotateY: 0,
    y: [0, -12, 0],
  }}
  transition={{
    opacity: { duration: 0.8 },
    scale: { duration: 0.8 },
    rotateY: { duration: 1 },
    y: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
>

            <div className="code-card">

              <div className="code-header">

                <div className="dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <p>
                  developer.js
                </p>

              </div>

              <div className="code-body">

                <p>
                  <span className="purple">
                    const
                  </span>{" "}
                  <span className="blue">
                    developer
                  </span>{" "}
                  = {"{"}
                </p>

                <p className="indent">
                  name:{" "}
                  <span className="green">
                    "Adil Ahmad"
                  </span>,
                </p>

                <p className="indent">
                  role:{" "}
                  <span className="green">
                    "MERN Developer"
                  </span>,
                </p>

                <p className="indent">
                  passion:{" "}
                  <span className="green">
                    "Building"
                  </span>,
                </p>

                <p className="indent">
                  learning:{" "}
                  <span className="green">
                    "AI/ML"
                  </span>,
                </p>

                <p className="indent">
                  coffee:{" "}
                  <span className="orange">
                    true
                  </span>
                </p>

                <p>
                  {"}"}
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="section about">

        <div className="container">

          <div className="section-heading">
            <span>01.</span>
            <h2>About Me</h2>
          </div>

          <div className="about-grid">

            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <p>
                I'm a passionate Full Stack Developer who enjoys
                turning ideas into real-world applications.
              </p>

              <p>
                My primary expertise is in the MERN stack, where I work
                with React, Node.js, Express and MongoDB to build
                complete full-stack applications.
              </p>

              <p>
                I'm also exploring Artificial Intelligence and Machine
                Learning to build smarter products and integrate AI
                into modern web applications.
              </p>

              <p>
                Apart from development, I enjoy mentoring students and
                helping them improve their programming and
                problem-solving skills.
              </p>

            </motion.div>


            <motion.div
              className="about-stats"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <div className="stat-card">
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>

              <div className="stat-card">
                <h3>10+</h3>
                <p>Projects Built</p>
              </div>

              <div className="stat-card">
                <h3>500+</h3>
                <p>DSA Problems</p>
              </div>

              <div className="stat-card">
                <h3>MERN</h3>
                <p>Primary Stack</p>
              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section id="skills" className="section">

        <div className="container">

          <div className="section-heading">
            <span>02.</span>
            <h2>My Skills</h2>
          </div>

          <div className="skills-grid">

            {skills.map((skill, index) => (

              <motion.div
                className="skill-card"
                key={skill.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
              >

                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h3>
                  {skill.title}
                </h3>

                <div className="skill-list">

                  {skill.skills.map((item) => (

                    <span key={item}>
                      {item}
                    </span>

                  ))}

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section projects-section"
      >

        <div className="container">

          <div className="section-heading">
            <span>03.</span>
            <h2>Featured Projects</h2>
          </div>

          <p className="section-description">
            Some of the projects I've worked on while exploring
            full-stack development and AI.
          </p>

          <div className="projects-grid">

            {projects.map((project, index) => (

   <motion.div
  className="project-card"
  key={project.title}

  /* Entrance animation */
  initial={{
    opacity: 0,
    y: 50,
    scale: 0.95,
  }}

  whileInView={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}

  /* 3D hover animation */
  whileHover={{
    y: -12,
    rotateX: 5,
    rotateY: -5,
    scale: 1.02,
  }}

  viewport={{
    once: true,
    amount: 0.2,
  }}

  transition={{
    duration: 0.6,
    delay: index * 0.15,
    ease: "easeOut",
  }}
>
  <div className="project-top">

    <div className="folder">
      &lt;/&gt;
    </div>

    <div className="project-links">

      <a
        href={project.github}
        aria-label={`${project.title} GitHub`}
      >
        <span className="social-icon">
          GH
        </span>
      </a>

      <a
        href={project.live}
        aria-label={`${project.title} Live Demo`}
      >
        <ExternalLink size={20} />
      </a>

    </div>

  </div>

  <h3>
    {project.title}
  </h3>

  <p>
    {project.description}
  </p>

  <div className="project-tech">

    {project.tech.map((tech) => (
      <span key={tech}>
        {tech}
      </span>
    ))}

  </div>

</motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}

      <section
        id="experience"
        className="section"
      >

        <div className="container">

          <div className="section-heading">
            <span>04.</span>
            <h2>Experience</h2>
          </div>

          <div className="timeline">

            <div className="timeline-item">

              <div className="timeline-dot"></div>

              <div className="timeline-content">

                <p className="timeline-date">
                  Present
                </p>

                <h3>
                  Technical Mentor
                </h3>

                <h4>
                  University / Education
                </h4>

                <p>
                  Mentoring students in programming, DSA,
                  development and technical problem solving.
                  Helping learners understand practical
                  software development concepts.
                </p>

              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-dot"></div>

              <div className="timeline-content">

                <p className="timeline-date">
                  Previous Experience
                </p>

                <h3>
                  Full Stack Developer
                </h3>

                <h4>
                  Startup
                </h4>

                <p>
                  Worked on modern web applications using
                  React, Node.js, Express, MongoDB and REST APIs.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact-section"
      >

        <div className="container">

          <div className="contact-box">

            <p className="contact-number">
              05. What's Next?
            </p>

            <h2>
              Let's Build Something
            </h2>

            <h3>
              Amazing Together.
            </h3>

            <p>
              I'm always interested in discussing new projects,
              creative ideas and opportunities to build useful
              products.
            </p>

            <a
              href="mailto:yourmail@example.com"
              className="primary-button"
            >
              Say Hello
              <Mail size={18} />
            </a>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <p>
          Designed & Built by{" "}
          <strong>
            Adil Ahmad
          </strong>
        </p>

        <div>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <span className="social-icon">
              GH
            </span>
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <span className="social-icon">
              in
            </span>
          </a>

          <a
            href="mailto:yourmail@example.com"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>

        </div>

      </footer>

    </div>
    </>
  );
}

export default App;
