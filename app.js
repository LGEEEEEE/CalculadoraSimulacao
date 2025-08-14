document.getElementById('loginBtn').addEventListener('click', async () => {
    const nome = document.getElementById('username').value;
    const senha = document.getElementById('password').value;
    const messageEl = document.getElementById('message');

    const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, senha })
    });

    if (res.ok) {
        // Se o login for bem-sucedido, armazena o nome do usuário e redireciona
        localStorage.setItem('userName', nome);
        window.location.href = 'calculadora.html'; // Redireciona para a página da calculadora
    } else {
        const data = await res.text();
        messageEl.textContent = data;
        messageEl.style.color = 'red';
    }
});

document.getElementById('registerBtn').addEventListener('click', async () => {
    const nome = prompt('Digite o novo usuário:');
    const senha = prompt('Digite a nova senha:');
    const messageEl = document.getElementById('message');

    if (!nome || !senha) {
        messageEl.textContent = 'Nome ou senha não podem ser vazios.';
        messageEl.style.color = 'red';
        return;
    }

    const res = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, senha })
    });

    const data = await res.text();
    messageEl.textContent = data;
    messageEl.style.color = res.ok ? 'green' : 'red';
});