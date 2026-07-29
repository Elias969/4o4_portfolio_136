// SIMULAÇÃO DA BASE DE DADOS (Aqui entra o JSON alimentado pela pessoa de Dados)
const studentsData = [
  {
    id: 1,
    name: "Estudante Exemplar 01",
    role: "frontend",
    bio: "Entusiasta de CSS, React e interfaces acessíveis.",
    skills: ["HTML", "CSS", "JS"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    avatar: "assets/images/elias.jpeg"
  },
  {
    id: 2,
    name: "Estudante Exemplar 02",
    role: "backend",
    bio: "Focado em APIs RESTful, Node.js e banco de dados.",
    skills: ["Node.js", "SQL", "Express"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    avatar: "https://via.placeholder.com/80"
  },
  {
    id: 3,
    name: "Estudante Exemplar 03",
    role: "uiux",
    bio: "Aixonado por pesquisa de usuário, Figma e Design Systems.",
    skills: ["Figma", "Wireframing", "UI"],
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    avatar: "https://via.placeholder.com/80"
  }
];

// RENDERIZAR OS CARDS DOS ESTUDANTES
function renderStudents(students) {
  const container = document.getElementById('students-grid');
  container.innerHTML = '';

  students.forEach(student => {
    const card = document.createElement('div');
    card.classList.add('student-card');
    
    // Insere as tags de skills
    const skillsHTML = student.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');

    card.innerHTML = `
      <img src="${student.avatar}" alt="${student.name}" class="student-avatar">
      <h3 class="student-name">${student.name}</h3>
      <span class="student-role">${student.role}</span>
      <p class="student-bio">${student.bio}</p>
      <div class="student-skills">${skillsHTML}</div>
      <div class="student-links">
        <a href="${student.github}" target="_blank">GitHub</a>
        <a href="${student.linkedin}" target="_blank">LinkedIn</a>
      </div>
    `;

    container.appendChild(card);
  });
}

// LOGICA DE FILTRAGEM (5.1 Filtros por Especialidade)
function setupFilters() {
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // Atualizar classe ativa
      buttons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      if (filter === 'all') {
        renderStudents(studentsData);
      } else {
        const filtered = studentsData.filter(s => s.role === filter);
        renderStudents(filtered);
      }
    });
  });
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
  renderStudents(studentsData);
  setupFilters();
});