// html clássico
// contador
// light dark
// botão instagram
// css (boostrap)

//variaveis globais de identificadores manipulaveis
const contadorValue = document.getElementById("contador");
const body = document.body;
const imagem = document.getElementById("img");
const icon = document.querySelector("#icon");

//troca do tema
//função responsavel pela troca de tema do website
const toggleTheme = () => {
  body.classList.toggle("dark");
  atualizaIcone();
  alterarImagem();
};

const getTemaAtual = () =>
  document.body.classList.contains("dark") ? "dark" : "light";

//função responsavel por alterar o icone do botão de troca de tema
const atualizaIcone = () => {
  if (!icon) return;
  icon.className =
    "bi icon " + (getTemaAtual() === "light" ? "bi-moon" : "bi-sun");
};

//função para alterar imagem
const alterarImagem = () => {
  if (!imagem) return;
  imagem.src = getTemaAtual() === "light" ? "./umzezaoae.jpg" : "./michel.jpg";
};

//contador
let contador = 0;

//função para aumentar 1 no contador
const incrementar = () => {
  contador++;
  atualizarDisplay();
};

//função para diminuir 1 no contador
const decrementar = () => {
  if (contador > 0) {
    contador--;
    atualizarDisplay();
  }
};

//função para resetar o contador
const resetar = () => {
  contador = 0;
  atualizarDisplay();
};

//função para atualizar o display do contador
const atualizarDisplay = () => {
  contadorValue.textContent = contador;
};
