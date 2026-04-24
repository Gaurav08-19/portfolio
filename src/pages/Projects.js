import '../styles/Projects.css';

const projects = [
  {
    title: 'DJ Visual Loop Collection',
    date: 'January 2026',
    type: 'Self-Initiated Project',
    tags: ['After Effects', 'Blender', 'LED Visuals', 'Audio-Reactive'],
    description:
      'Designed and rendered high-energy audio-reactive visual loops compatible with LED walls used in concerts and college festivals. Built a professional portfolio targeting live DJ performance markets.',
    highlights: [
      'Designed & rendered audio-reactive visual loops in After Effects and Blender',
      'Focused on LED-wall compatible formats for concerts and college festivals',
      'Built a portfolio targeting live DJ performance environments',
    ],
    color: '#F2A007',
  },
  {
    title: '3D Commercial Product Advertisement',
    date: 'December 2025',
    type: 'Self-Initiated Project',
    tags: ['Blender 3D', 'Cinematic Lighting', 'Texturing', 'Brand Design'],
    description:
      'Created a realistic 3D product advertisement using Blender, applying cinematic lighting, advanced texturing, and camera animation techniques informed by brand psychology and premium ad storytelling.',
    highlights: [
      'Created realistic 3D product ad using Blender with cinematic camera animation',
      'Applied advanced lighting and PBR texturing techniques',
      'Studied brand psychology and premium ad storytelling for positioning',
    ],
    color: '#c07f06',
  },
  {
    title: 'Event Promotions & Branding – Aether/Airo',
    date: 'January 2026',
    type: 'Mahindra University',
    tags: ['Event Marketing', 'Branding', 'Team Leadership', 'Sponsorship'],
    description:
      'Led promotions and marketing strategy for Mahindra University\'s cultural and sports festivals (Aether/Airo). Assisted in sponsorship positioning, audience engagement, and coordinated cross-functional student teams for end-to-end event execution.',
    highlights: [
      'Developed promotions & marketing strategy for cultural & sports fest',
      'Assisted in sponsorship positioning and audience engagement campaigns',
      'Coordinated cross-functional student teams for event execution',
    ],
    color: '#f5b93a',
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <div className="projects-container">
        <div className="projects-header">
          <h1 className="projects-title">Projects</h1>
          <p className="projects-subtitle">
            A collection of creative and technical work spanning 3D visuals, DJ loops, and event branding.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project, i) => (
            <article className="project-card" key={i} style={{ '--card-accent': project.color }}>
              <div className="project-card-inner">
                <div className="project-meta">
                  <span className="project-type">{project.type}</span>
                  <span className="project-date">{project.date}</span>
                </div>

                <h2 className="project-title">{project.title}</h2>
                <p className="project-desc">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <div className="project-tags">
                    {project.tags.map((tag, k) => (
                      <span className="project-tag" key={k}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="project-accent-bar" />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
