// ==========================================================================
// LISTA DE ALUNOS (PESSOA DE DADOS: É AQUI QUE VOCÊ ADICIONA AS PESSOAS)
// ==========================================================================

const alunos = [
  {
    nome: "Elias Ramos",
    area: "frontend", // Opções: 'frontend' ou 'backend'
    foto: "assets/images/elias.jpeg", // Caminho da imagem da pessoa
    bio: "Tech Lead do grupo e desenvolvedor Front-end.",
    github: "https://github.com/Elias969",
    linkedin: "https://linkedin.com"
  },
  {
    nome: "Ana Souza",
    area: "backend",
    foto: "https://via.placeholder.com/80", // Exemplo com foto genérica
    bio: "Aixonada por Node.js e banco de dados SQL.",
    github: "https://github.com",
    linkedin: "https://linkedin.com"
  }
  
  
  // PARA ADICIONAR UM NOVO ALUNO:
  // Copie o bloco entre chaves { ... }, coloque uma vírgula no final do anterior e cole abaixo!
];

// ==========================================================================
// FUNÇÃO QUE DESENHA OS CARDS DOS ALUNOS NA TELA (NÃO PRECISA MEXER AQUI)
// ==========================================================================
function desenharAlunos(lista) {
  const container = document.getElementById('lista-alunos');
  container.innerHTML = ''; // Limpa a lista antes de desenhar

  lista.forEach(aluno => {
    // Criar o HTML de cada card
    const cardHTML = `
      <div class="card">
        <img src="${aluno.foto}" alt="${aluno.nome}" class="avatar" onerror="this.src='https://via.placeholder.com/80'">
        <h3>${aluno.nome}</h3>
        <span class="sub-title">${aluno.area}</span>
        <p>${aluno.bio}</p>
        <div style="margin-top: 10px;">
          <a href="${aluno.github}" target="_blank" style="color: #002B66; font-size: 0.85rem; margin-right: 10px;">GitHub</a>
          <a href="${aluno.linkedin}" target="_blank" style="color: #002B66; font-size: 0.85rem;">LinkedIn</a>
        </div>
      </div>
    `;
    container.innerHTML += cardHTML;
  });
}

// ==========================================================================
// FUNÇÃO DOS FILTROS (NÃO PRECISA MEXER AQUI)
// ==========================================================================
function filtrarAlunos(categoria) {
  // Atualizar visual dos botões
  const botoes = document.querySelectorAll('.filter-btn');
  botoes.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  // Filtrar a lista
  if (categoria === 'todos') {
    desenharAlunos(alunos);
  } else {
    const listaFiltrada = alunos.filter(a => a.area === categoria);
    desenharAlunos(listaFiltrada);
  }
}

// Desenhar todos os alunos assim que a página carregar
document.addEventListener('DOMContentLoaded', () => {
  desenharAlunos(alunos);
});