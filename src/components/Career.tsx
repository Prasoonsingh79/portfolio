import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE Intern</h4>
                <h5>Bluestock™ (Remote)</h5>
              </div>
              <h3>Jul 2025 - Aug 2025</h3>
            </div>
            <ul>
              <li>Worked as a Software Development Engineer Intern contributing to remote projects.</li>
              <li>Completed development assignments during the course of the internship.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Development Intern</h4>
                <h5>Nimbus Adcom Pvt. Ltd., Noida</h5>
              </div>
              <h3>Jun 2025 - Aug 2025</h3>
            </div>
            <ul>
              <li>Developed scalable dashboards using Next.js, React, Prisma, and PostgreSQL.</li>
              <li>Worked on backend APIs, database modeling, and production-grade deployment.</li>
              <li>Implemented authentication, role-based access, and optimized queries.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>Zidio Development (Remote)</h5>
              </div>
              <h3>May 2025 - Jun 2025</h3>
            </div>
            <ul>
              <li>Built responsive web applications using HTML, CSS, JavaScript, and React.</li>
              <li>Integrated RESTful APIs for seamless data flow and dynamic UI updates.</li>
              <li>Collaborated with designers and backend teams to deliver production-ready features.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science and Engineering</h4>
                <h5>SRMS College of Engineering, Technology & Research</h5>
              </div>
              <h3>2022 - 2026</h3>
            </div>
            <ul>
              <li>Pursuing Bachelor of Technology with a focus on Computer Science.</li>
              <li>Current CGPA: 8.3</li>
            </ul>
          </div>
          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Full Stack Developer</h4>
                <h5>Monocept (Max Life Insurance)</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Led two development teams on Mpro, a large-scale insurance
              operations platform. Developed multiple modules using React.js &
              migrated critical functionalities to Node.js microservices.
            </p>
          </div> */}
          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Logic Loop</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building Solid, a proprietary low-code platform using Angular,
              Next.js & NestJS. Delivering production-ready CMS-based projects
              including e-commerce, CRM, and import-export automation systems.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Career;
