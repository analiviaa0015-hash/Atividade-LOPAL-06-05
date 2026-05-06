let numUm = Number(prompt("Digite um número para a tabuada!"));
let mensagem = "";

for (let i = 1; i <= 10; i=i+1) {
    
mensagem = `${mensagem}${i} * ${numUm} = ${numUm*i}
`;
alert(mensagem)
}