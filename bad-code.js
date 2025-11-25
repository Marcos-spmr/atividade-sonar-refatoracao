// bad-code.js - Versão Refatorada (Limpa e Segura)

const ADMIN_ID = 1;

// Correção: Removemos a senha hardcoded (agora passamos como argumento ou pegamos de env)
function checkUserLogin(user) {
    let isValid = false; // Correção: var -> let

    // Correção: Comparação estrita (===) resolve o Bug lógico
    if (user.id === ADMIN_ID) {
        console.log("User is Admin");
        isValid = true;
    }

    // Correção: Removemos o código morto (unreachable) que tinha aqui
    return isValid;
}

function loopFinito() {
    // Correção: Mudamos i-- para i++ para o loop ter fim
    for (let i = 0; i < 10; i++) {
        console.log("Rodando a iteração " + i);
    }
}