// 1. Apontar para os elementos que criamos no HTML
const divSenha = document.getElementById('senha-gerada');
const botaoGerar = document.getElementById('btn-gerar');

// 2. Definir todos os caracteres possíveis
const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

// 3. Criar a função que gera a senha
function gerarSenha() {
    let senha = '';
    const tamanhoDaSenha = 12; // Você pode alterar este número

    for (let i = 0; i < tamanhoDaSenha; i++) {
        // Sorteia um número de 0 até o tamanho da lista de caracteres
        const numeroSorteado = Math.floor(Math.random() * caracteres.length);
        
        // Pega o caractere correspondente ao número sorteado e adiciona na senha
        senha += caracteres[numeroSorteado];
    }

    // 4. Joga a senha pronta na tela
    divSenha.textContent = senha;
}

// 5. Avisar o botão que ele deve rodar a função quando for clicado
botaoGerar.addEventListener('click', gerarSenha);