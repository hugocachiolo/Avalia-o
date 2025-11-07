const API_URL = 'https://jsonplaceholder.typicode.com/users';

function fetchUsers() {
  const resultDiv = document.getElementById('result');
  
  resultDiv.innerHTML = `
    <div class="text-center p-4 text-xl font-semibold text-blue-500 animate-pulse">
      Buscando dados...
    </div>
  `;

  fetch(API_URL)
    .then(response => {
      
        throw new Error(`Erro de rede: Status ${response.status}`);
      }
      
      return response.json();
    })
    .then(data => {
      
      resultDiv.innerHTML = '';
      
      if (data.length === 0) {
        resultDiv.innerHTML = '<p class="text-center text-gray-500">Nenhum dado encontrado.</p>';
        return;
      }

      data.forEach(user => {
        const userCard = document.createElement('div');
        
        userCard.className = 'p-4 bg-gray-100 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition duration-300';
        
        userCard.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between">
            <strong class="text-xl font-semibold text-gray-800">${user.name}</strong>
            <span class="text-sm text-blue-500 italic mt-1 sm:mt-0">${user.email}</span>
          </div>
          <p class="text-sm text-gray-500 mt-2">
            Telefone: ${user.phone.split(' ')[0] || 'N/A'} | Cidade: ${user.address.city}
          </p>
        `;
        
        resultDiv.appendChild(userCard);
      });
    })
    .catch(error => {

      console.error('Erro ao buscar dados:', error);
      resultDiv.innerHTML = `
        <div class="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg text-left">
          <p class="font-bold">Erro na API:</p>
          <p>Não foi possível carregar os dados. Por favor, verifique sua conexão ou a disponibilidade da API.</p>
          <p class="text-sm italic mt-2">Detalhe: ${error.message}</p>
        </div>
      `;
    });
}

window.onload = fetchUsers;