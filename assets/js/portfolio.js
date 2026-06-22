const links = Array.from(document.querySelectorAll('.site-nav a'));
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
      return;
    }

    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
    });
  },
  { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
);

sections.forEach((section) => observer.observe(section));

document.querySelector('.theme-button')?.addEventListener('click', () => {
  document.body.classList.toggle('soft-theme');
});

const projectTabs = Array.from(document.querySelectorAll('[data-project-filter]'));
const projectCards = Array.from(document.querySelectorAll('[data-project-group]'));

const setProjectFilter = (group) => {
  projectTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.projectFilter === group);
  });

  projectCards.forEach((card) => {
    card.hidden = card.dataset.projectGroup !== group;
  });
};

projectTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setProjectFilter(tab.dataset.projectFilter);
  });
});

if (projectTabs.length > 0) {
  setProjectFilter(projectTabs[0].dataset.projectFilter);
}
