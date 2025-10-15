const apiBaseUrl = 'https://crudcrud.com/api/6463ef44587e4623930d7cca78e11526/clientes';

const form = document.getElementById('cliente-form');
const lista = document.getElementById('lista-clientes');

function carregarClientes() {
  fetch(apiBaseUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Erro ao carregar clientes: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      lista.innerHTML = '';
      data.forEach(cliente => {
        const li = document.createElement('li');
        li.innerHTML = `
          <strong>${cliente.nome}</strong> - ${cliente.email}
          <button onclick="deletarCliente('${cliente._id}')">Excluir</button>
        `;
        lista.appendChild(li);
      });
    })
    .catch(error => console.error(error));
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    alert('Preencha todos os campos!');
    return;
  }

  const novoCliente = { nome, email };

  fetch(apiBaseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(novoCliente)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`Erro ao cadastrar: ${response.status}`);
      }
      return response.json();
    })
    .then(() => {
      form.reset();
      carregarClientes();
    })
    .catch(error => console.error(error));
});

function deletarCliente(id) {
  fetch(`${apiBaseUrl}/${id}`, {
    method: 'DELETE'
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`Erro ao deletar: ${response.status}`);
      }
      carregarClientes();
    })
    .catch(error => console.error(error));
}

window.onload = carregarClientes;