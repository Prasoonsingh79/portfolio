import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div className="stylish-box">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="terminal-title">prasoon@portfolio: ~</span>
          </div>
          <div className="terminal-body">
            <h3 className="title">About Me</h3>
            <p className="para">
              <span className="prompt">{">"}</span> Hello! I'm <span className="highlight-name">Prasoon Singh</span>, from <span className="highlight-location">Varanasi, India</span>.
              <br />
              <br />
              I am a <span className="highlight-role">Full-stack developer</span> with strong experience in building scalable web applications. I recently worked extensively with <span className="highlight-tech">AI and Machine Learning</span>, developing real-world applications involving computer vision, image captioning, and segmentation.
              <br />
              <br />
              I am currently pursuing a <span className="highlight-degree">B.Tech in Computer Science and Engineering</span> at <span className="highlight-college">Shri Ram Murti Smarak College of Engineering, Technology & Research</span> (2022–2026) with a CGPA of <span className="highlight-cgpa">8.3</span>.
            </p>
            <br />
            <h3 className="title">Achievements</h3>
            <ul className="about-achievements">
              <li>Cleared Round 1 of Adobe Hackathon India</li>
              <li>Top 10 in CodTech IT Solutions Web Development Hackathon</li>
              <li>Oracle University – AI Foundations Certified</li>
              <li>Completed 160 Days DSA Challenge (GeeksforGeeks)</li>
              <li>Received Best Intern Award at Nimbus Adcom Pvt. Ltd.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
