import '../styles/Home.css';
import profilePic from '../profile.jpeg';

const skills = [
  { category: 'Programming', items: ['Python', 'Problem Solving', 'Basic Shader', 'Real-time Graphics'] },
  { category: 'Design Tools', items: ['Adobe After Effects', 'Blender 3D', 'Resolume Arena', 'Unreal Engine'] },
];

const details = [
  { label: 'Name', value: 'Gaurav Naidu Korada' },
  { label: 'Phone', value: '+91 7337326677' },
  { label: 'College Email', value: 'se23ucse064@mahindrauniversity.edu.in' },
  { label: 'Personal Email', value: 'gauravnaidu.korada@gmail.com' },
  { label: 'University', value: 'Mahindra University, Hyderabad' },
  { label: 'Program', value: 'B.Tech Computer Science Engineering' },
  { label: 'CGPA', value: '7.2 / 10 (till 3rd year)' },
];

const interests = [
  { icon: '🎛️', title: 'DJ Culture & Live Visuals', desc: 'Building audio-reactive visual loops for concerts and live DJ performances using LED-wall compatible formats.' },
  { icon: '🎬', title: '3D Commercial Advertising', desc: 'Crafting cinematic 3D product advertisements with advanced lighting, texturing, and brand storytelling.' },
  { icon: '⚡', title: 'Creative Technology', desc: 'Merging engineering problem-solving with immersive real-time brand experiences using tools like Unreal Engine.' },
  { icon: '📣', title: 'Event Branding & Marketing', desc: 'Strategizing promotions, sponsorships, and audience engagement campaigns for large-scale university events.' },
];

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-tag">Creative Technologist</p>
            <h1 className="hero-name">Gaurav Naidu<br /><span>Korada</span></h1>
            <p className="hero-bio">
              Aspiring Creative Technologist merging engineering problem-solving with high-end visual
              storytelling. Focused on DJ visuals, 3D commercial advertising, and real-time immersive brand experiences.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => document.getElementById('details').scrollIntoView({ behavior: 'smooth' })}>Get in Touch</button>
              <button className="btn btn-ghost" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>Learn More</button>
            </div>
          </div>
          <div className="hero-avatar">
            <div className="avatar-ring">
              <img src={profilePic} alt="Gaurav Naidu Korada" className="avatar-img" />
            </div>
            <div className="avatar-glow" />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section" id="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-card">
              <p className="about-text">
                I'm a 3rd-year B.Tech Computer Science student at Mahindra University, Hyderabad, passionate about
                blending technology with creative arts. My work spans audio-reactive DJ visuals, 3D product advertising,
                and event branding — all driven by a desire to create immersive experiences that leave an impact.
              </p>
              <p className="about-text">
                I've worked as an intern at Bluvoir, Hyderabad, contributing to live IT application development and
                documentation. Outside of tech, I'm deeply involved in university cultural and sports initiatives,
                bringing the same energy to both code and creativity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Research Interests</h2>
          <div className="interests-grid">
            {interests.map((item, i) => (
              <div className="interest-card" key={i}>
                <span className="interest-icon">{item.icon}</span>
                <h3 className="interest-title">{item.title}</h3>
                <p className="interest-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Details */}
      <section className="section" id="details">
        <div className="container">
          <h2 className="section-title">Personal Details</h2>
          <div className="details-grid">
            {details.map((d, i) => (
              <div className="detail-row" key={i}>
                <span className="detail-label">{d.label}</span>
                <span className="detail-value">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-wrapper">
            {skills.map((group, i) => (
              <div className="skill-group" key={i}>
                <h3 className="skill-category">{group.category}</h3>
                <div className="skill-tags">
                  {group.items.map((skill, j) => (
                    <span className="skill-tag" key={j}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
