/* ATIVIDADE PRÁTICA - FUNDAMENTOS DA PROGRAMAÇÃO WEB
   Aluno: João Lucas
   Funcionalidade: Validação de formulário e Menu Responsivo
*/

// --- 1. LÓGICA DO MENU MOBILE ---
const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');

// Adiciona o evento de clique para abrir/fechar o menu no celular
menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active'); // Liga/desliga a classe 'active' do CSS
});

// Fecha o menu automaticamente ao clicar em qualquer link (melhora a experiência)
document.querySelectorAll('#nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});


// --- 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO ---
const form = document.getElementById('formContato');

form.addEventListener('submit', function(event) {
    // Impede o envio padrão para validar com JS [cite: 56]
    event.preventDefault();

    // Captura os valores digitados e remove espaços vazios
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Verificação de campos vazios [cite: 58]
    if (nome === "" || email === "" || mensagem === "") {
        alert("Atenção: Todos os campos (Nome, E-mail e Mensagem) devem ser preenchidos.");
        return;
    }

    // Validação de formato de e-mail (usuario@dominio.com) [cite: 59]
    if (!email.includes('@') || !email.includes('.')) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // --- 3. SIMULAÇÃO DE ENVIO COM SUCESSO  ---
    // Exibe mensagem de confirmação
    alert("Mensagem enviada com sucesso! Obrigado pelo contato, " + nome + ".");
    
    // Limpa os campos do formulário após o envio 
    form.reset();
});