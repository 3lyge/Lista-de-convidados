const API = "https://crudcrud.com/api/b7dd6b9b9a604833a17fa187e71e4ca5/convidados";

const addNome  = document.getElementById("nome");
const addEmail = document.getElementById("email");
const addValor = document.getElementById("valor");
const btnAdd   = document.getElementById("add");

// Carrega a lista do CrudCrud e renderiza do zero
function carregarLista() {
  const ul = document.querySelector("ul");
  ul.innerHTML = ""; // limpa antes de renderizar

  fetch(API)
    .then((response) => response.json())
    .then((dados) => {
      dados.forEach((element) => {
        criarItem(element.nome, element._id);
      });
    });
}

// ─ Cria um <li> na tela com o botão de deletar 
function criarItem(nome, id) {
  const ul = document.querySelector("ul");
  const li = document.createElement("li");
  li.textContent = nome;

  const btnDel = document.createElement("button");
  btnDel.textContent = "X";
  btnDel.classList.add("btnDelete");

  btnDel.addEventListener("click", () => {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => {
        li.remove(); // remove da tela só após confirmar o DELETE
      });
  });

  li.appendChild(btnDel);
  ul.appendChild(li);
}

// POST: adiciona novo convidado
btnAdd.addEventListener("click", (evento) => {
  evento.preventDefault();

  if (addNome.value.trim() === "" || addEmail.value.trim() === "") return;

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nome:  addNome.value,
      email: addEmail.value,
      valor: addValor.value,
    }),
  })
    .then((response) => response.json())
    .then((dados) => {
      criarItem(dados.nome, dados._id);
      addNome.value  = "";
      addEmail.value = "";
      addValor.value = "";
    });
});

// Carrega a lista assim que a página abre 
carregarLista();