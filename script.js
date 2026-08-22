document.addEventListener("DOMContentLoaded", () => {
  // year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Projects (static since no backend)
  const projects = [
    { title: "Fox X", meta: "Python / AI", img: "assets/project1.png" },
    { title: "Fire Extinguisher Robot", meta: "Arduino / C++", img: "assets/project2.png" },
    { title: "Airline Registration System", meta: "Database / Web", img: "assets/project3.png" }
  ];

  const grid = document.getElementById("projects");
  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <div class="title">${p.title}</div>
      <div class="meta">${p.meta}</div>
    `;
    grid.appendChild(card);
  });

  // Contact form (static)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "Message sent! (Demo mode)";
    form.reset();
  });
});
