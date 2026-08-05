let alunos = [];
let graficoNotas, graficoPizza, graficoLinha;

// Carregar dados salvos
window.onload = function() {
  const dadosSalvos = localStorage.getItem("alunos");
  if (dadosSalvos) {
    alunos = JSON.parse(dadosSalvos);
    mostrarAlunos();
  }
};

function salvarDados() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

function adicionarAluno() {
  const nome = document.getElementById("nome").value;
  const nota = document.getElementById("nota").value;

  if (nome !== "" && nota !== "") {
    alunos.push({ nome: nome, nota: Number(nota) });
    salvarDados();
    document.getElementById("nome").value = "";
    document.getElementById("nota").value = "";
    mostrarAlunos();
  }
}

function mostrarAlunos(lista = alunos) {
  let resultadoHTML = "<h3>Lista de alunos:</h3>";
  lista.forEach((aluno, index) => {
    resultadoHTML += `
      <div class="linha-aluno">
        <span class="info-aluno">${aluno.nome} - Nota: ${aluno.nota}</span>
        <div class="botoes">
          <button onclick="editarAluno(${index})" class="btn-editar">Editar</button>
          <button onclick="removerAluno(${index})" class="btn-remover">Remover</button>
        </div>
      </div>
    `;
  });
  document.getElementById("resultado").innerHTML = resultadoHTML;

  mostrarGraficoBarras(lista);
  mostrarGraficoPizza(lista);
  mostrarGraficoLinha(lista);
}



function editarAluno(index) {
  const novoNome = prompt("Novo nome:", alunos[index].nome);
  const novaNota = prompt("Nova nota:", alunos[index].nota);

  if (novoNome !== null && novaNota !== null) {
    alunos[index].nome = novoNome;
    alunos[index].nota = Number(novaNota);
    salvarDados();
    mostrarAlunos();
  }
}

function removerAluno(index) {
  if (confirm(`Deseja remover ${alunos[index].nome}?`)) {
    alunos.splice(index, 1);
    salvarDados();
    mostrarAlunos();
  }
}

// Ordenação e Filtros
function ordenarPorNota() {
  alunos.sort((a, b) => b.nota - a.nota);
  mostrarAlunos();
}

function ordenarPorNome() {
  alunos.sort((a, b) => a.nome.localeCompare(b.nome));
  mostrarAlunos();
}

function filtrarPorNota(minima) {
  const filtrados = alunos.filter(aluno => aluno.nota >= minima);
  mostrarAlunos(filtrados);
}

function filtrarPorNotaInput() {
  const minima = Number(document.getElementById("notaMinima").value);
  filtrarPorNota(minima);
}

// Gráficos
function mostrarGraficoBarras(lista) {
  const ctx = document.getElementById("graficoNotas").getContext("2d");
  const nomes = lista.map(aluno => aluno.nome);
  const notas = lista.map(aluno => aluno.nota);

  if (graficoNotas) graficoNotas.destroy();

  graficoNotas = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: nomes,
      datasets: [{
        label: 'Notas dos alunos',
        data: notas,
        backgroundColor: 'rgba(54, 162, 235, 0.6)'
      }]
    }
  });
}

function mostrarGraficoPizza(lista) {
  const ctx = document.getElementById("graficoPizza").getContext("2d");
  const nomes = lista.map(aluno => aluno.nome);
  const notas = lista.map(aluno => aluno.nota);

  if (graficoPizza) graficoPizza.destroy();

  graficoPizza = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: nomes,
      datasets: [{
        label: 'Notas dos alunos',
        data: notas,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)'
        ]
      }]
    }
  });
}

function mostrarGraficoLinha(lista) {
  const ctx = document.getElementById("graficoLinha").getContext("2d");
  const nomes = lista.map(aluno => aluno.nome);
  const notas = lista.map(aluno => aluno.nota);

  if (graficoLinha) graficoLinha.destroy();

  graficoLinha = new Chart(ctx, {
    type: 'line',
    data: {
      labels: nomes,
      datasets: [{
        label: 'Notas dos alunos',
        data: notas,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true,
        tension: 0.3
      }]
    }
  });
}
