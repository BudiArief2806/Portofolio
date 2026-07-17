import { Certification, Education, Experience, Portfolio, RevoProject, SkillGroup, Stat, TechnicalSkillGroup } from './portfolio.types';

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const renderStats = (stats: Stat[]): string => `
  <div class="hero-stats">
    ${stats
      .map(
        (stat) => `
          <div class="stat-card">
            <span class="stat-icon" aria-hidden="true">+</span>
            <strong>${escapeHtml(stat.value)}</strong>
            <small>${escapeHtml(stat.label)}</small>
          </div>
        `,
      )
      .join('')}
  </div>
`;

const renderExperience = (items: Experience[]): string => `
  <div class="timeline">
    ${items
      .map(
        (item) => `
          <article class="timeline-item">
            <span class="timeline-dot"></span>
            <time>${escapeHtml(item.period)}</time>
            <h3>${escapeHtml(item.role)}</h3>
            <p class="company">${escapeHtml(item.company)}</p>
            ${item.achievements.map((achievement) => `<p>${escapeHtml(achievement)}</p>`).join('')}
          </article>
        `,
      )
      .join('')}
  </div>
`;

const renderSkillColumns = (groups: SkillGroup[]): string => `
  <div class="skill-columns">
    ${groups
      .map(
        (group) => `
          <div class="skill-column">
            <h3>${escapeHtml(group.title)}</h3>
            <ul>
              ${group.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join('')}
            </ul>
          </div>
        `,
      )
      .join('')}
  </div>
`;

const renderEducation = (items: Education[]): string => `
  <div class="feature-grid">
    ${items
      .map((item) => {
        const isRevoU = item.institution.toLowerCase() === 'revou';
        const tagName = isRevoU ? 'a' : 'article';
        const linkAttributes = isRevoU ? ' href="#revou-projects" aria-label="View RevoU projects"' : '';

        return `
          <${tagName} class="feature-card${isRevoU ? ' education-link' : ''}"${linkAttributes}>
            <div class="feature-visual">
              ${item.logoSrc ? `<img class="education-logo" src="${escapeHtml(item.logoSrc)}" alt="${escapeHtml(item.logoAlt ?? `${item.institution} logo`)}" />` : ''}
              <span>${escapeHtml(item.period)}</span>
            </div>
            <h3>${escapeHtml(item.institution)}</h3>
            <p class="feature-meta">${escapeHtml(item.program)}</p>
            ${item.description ? `<p>${escapeHtml(item.description)}</p>` : '<p>Formal education background listed in the portfolio document.</p>'}
            ${isRevoU ? '<span class="card-link-label">View RevoU Projects</span>' : ''}
          </${tagName}>
        `;
      })
      .join('')}
  </div>
`;

const renderProjectGallery = (project: RevoProject): string => {
  if (!project.galleryImages?.length) {
    return '';
  }

  return `
    <div class="project-gallery" aria-label="${escapeHtml(project.title)} gallery">
      ${project.galleryImages
        .map(
          (image) => `
            <figure class="project-gallery-item">
              <a href="${escapeHtml(image.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(image.alt)}">
                <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy" />
              </a>
              ${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ''}
            </figure>
          `,
        )
        .join('')}
    </div>
  `;
};

const renderProjectVideo = (project: RevoProject): string => {
  if (!project.video) {
    return '';
  }

  return `
    <figure class="project-video">
      <video controls preload="metadata" playsinline aria-label="${escapeHtml(project.video.title)}">
        <source src="${escapeHtml(project.video.src)}" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      ${project.video.caption ? `<figcaption>${escapeHtml(project.video.caption)}</figcaption>` : ''}
    </figure>
  `;
};

const renderProjects = (projects: RevoProject[]): string => `
  <div class="project-tabs" aria-label="Project categories">
    <button class="project-tab active" type="button" data-project-filter="RevoU">RevoU</button>
    <button class="project-tab" type="button" data-project-filter="Shell">Shell</button>
    <button class="project-tab" type="button" data-project-filter="Personal">Personal</button>
  </div>
  <div class="project-grid">
    ${projects
      .map(
        (project) => `
          <article class="project-card tone-${project.tone}" data-project-group="${escapeHtml(project.group)}">
            <div class="project-head">
              ${
                project.imageHref
                  ? `<a class="project-folder" href="${escapeHtml(project.imageHref)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)} project image"><span aria-hidden="true"></span></a>`
                  : '<div class="project-folder" aria-hidden="true"><span></span></div>'
              }
              <div>
                <h3>${escapeHtml(project.title)}</h3>
                ${project.subtitle ? `<p>${escapeHtml(project.subtitle)}</p>` : ''}
              </div>
              <span>${escapeHtml(project.category)}</span>
            </div>
            ${renderProjectVideo(project)}
            ${renderProjectGallery(project)}
            <ul class="project-list">
              ${project.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}
            </ul>
            <div class="project-metrics">
              ${project.metrics
                .map(
                  (metric) => `
                    <div>
                      <strong>${escapeHtml(metric.value)}</strong>
                      <small>${escapeHtml(metric.label)}</small>
                    </div>
                  `,
                )
                .join('')}
            </div>
            <div class="project-stack">
              ${project.stack.map((tool) => `<span>${escapeHtml(tool)}</span>`).join('')}
            </div>
            <div class="project-foot">
              <time>${escapeHtml(project.period)}</time>
              ${
                project.linkLabel
                  ? project.linkHref
                    ? `<a class="project-action" href="${escapeHtml(project.linkHref)}">${escapeHtml(project.linkLabel)}</a>`
                    : `<span class="project-action">${escapeHtml(project.linkLabel)}</span>`
                  : ''
              }
            </div>
          </article>
        `,
      )
      .join('')}
  </div>
`;

const renderAchievements = (certifications: Certification[]): string => `
  <div class="achievement-grid">
    ${certifications
      .map((item) => {
        const tagName = item.linkHref ? 'a' : 'article';
        const linkAttributes = item.linkHref
          ? ` href="${escapeHtml(item.linkHref)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(item.title)} certificate"`
          : '';

        return `
          <${tagName} class="achievement-card"${linkAttributes}>
            <span class="achievement-icon" aria-hidden="true">A</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.issuer)}</small>
            <p>${escapeHtml(item.period)}</p>
          </${tagName}>
        `;
      })
      .join('')}
  </div>
`;

const renderTechnicalSkills = (groups: TechnicalSkillGroup[]): string => `
  <div class="technical-card">
    <div class="technical-title">
      <span class="technical-title-icon" aria-hidden="true">&lt;/&gt;</span>
      <h3>Technical Skills:</h3>
    </div>
    <div class="technical-rows">
      ${groups
        .map(
          (group) => `
            <article class="technical-row">
              <h4>${escapeHtml(group.title)}:</h4>
              <div class="technical-pills">
                ${group.skills
                  .map(
                    (skill) => `
                      <span class="technical-pill">
                        <span>
                          ${
                            skill.iconSrc
                              ? `<img src="${escapeHtml(skill.iconSrc)}" alt="" />`
                              : escapeHtml(skill.badge)
                          }
                        </span>
                        ${escapeHtml(skill.name)}
                      </span>
                    `,
                  )
                  .join('')}
              </div>
            </article>
          `,
        )
        .join('')}
    </div>
  </div>
`;

const sectionTitle = (label: string): string => `
  <div class="section-title">
    <span aria-hidden="true"></span>
    <h2>${escapeHtml(label)}</h2>
  </div>
`;

export const renderPortfolioPage = (portfolio: Portfolio): string => `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="Portfolio of ${escapeHtml(portfolio.profile.name)}, ${escapeHtml(portfolio.profile.role)}." />
    <title>${escapeHtml(portfolio.profile.name)} - Portfolio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/assets/css/portfolio.css" />
  </head>
  <body>
    <header class="site-header">
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#home">Home</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#revou-projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="header-actions">
        <a class="download-button" href="/assets/files/Arief-Budianto_CV%20ATS%20.docx" download>Download CV</a>
        <button class="theme-button" type="button" aria-label="Toggle theme">Moon</button>
      </div>
    </header>

    <main id="home" class="page-shell">
      <section class="hero-panel">
        <div class="intro">
          <span class="eyebrow">Hello, I'm</span>
          <h1>${escapeHtml(portfolio.profile.name)}</h1>
          <h2>${escapeHtml(portfolio.profile.role)}</h2>
          <p>${escapeHtml(portfolio.profile.summary)}</p>
          <div class="hero-actions">
            <a class="primary-button" href="#education">View Education</a>
            <a class="secondary-button" href="mailto:${escapeHtml(portfolio.profile.email)}">Contact Me</a>
          </div>
        </div>
        ${renderStats(portfolio.stats)}
      </section>

      <section class="content-grid">
        <aside class="left-column">
          <section id="experience" class="panel">
            ${sectionTitle('Experience')}
            ${renderExperience(portfolio.experience)}
            <a class="text-link" href="#contact">Contact for full profile</a>
          </section>

          <section id="skills" class="panel">
            ${sectionTitle('Skills')}
            ${renderSkillColumns(portfolio.skillGroups)}
          </section>
        </aside>

        <div class="right-column">
          <section id="education" class="panel">
            <div class="panel-heading-row">
              ${sectionTitle('Education')}
              <a class="text-link" href="#revou-projects">View Projects</a>
            </div>
            ${renderEducation(portfolio.education)}
          </section>

          <section id="achievements" class="panel">
            ${sectionTitle('Achievements')}
            ${renderAchievements(portfolio.certifications)}
          </section>

          <section id="technical-skills" class="panel">
            ${renderTechnicalSkills(portfolio.technicalSkillGroups)}
          </section>
        </div>
      </section>

      <section id="revou-projects" class="projects-section">
        <div class="projects-heading">
          <span class="eyebrow">Projects</span>
          <h2>Selected Work</h2>
          <p>Portfolio projects grouped by RevoU bootcamp work, Shell operational experience, and personal learning.</p>
        </div>
        ${renderProjects(portfolio.revoProjects)}
      </section>

      <section id="contact" class="contact-bar">
        <a href="mailto:${escapeHtml(portfolio.profile.email)}">${escapeHtml(portfolio.profile.email)}</a>
        <a href="${escapeHtml(portfolio.profile.linkedin)}">LinkedIn</a>
        <a href="${escapeHtml(portfolio.profile.github)}">GitHub</a>
        <a class="primary-button" href="tel:${escapeHtml(portfolio.profile.phone)}">Get In Touch</a>
      </section>
    </main>

    <script src="/assets/js/portfolio.js"></script>
  </body>
</html>
`;
