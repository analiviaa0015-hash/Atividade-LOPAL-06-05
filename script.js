
let opcao;

do {
    opcao = Number(prompt("Insira sua área de interresse: 1-Inserir produto 2-Listar produtos 3- Sair"));

    if (opcao === 1){
        prompt("Você escolheu inserir os produtos...")
    } if (opcao === 2){
        prompt ("Você escolheu listar os produtos... ")
    }

} while (opcao != 3);

alert("Sessão encerada!");

