let quantidade = -1
let soma = 0
let media
let numero

while (numero != 0) {
    numero = Number(prompt("Digite o número (0 para sair)"));
    soma = soma + numero;
    quantidade = quantidade + 1;
    media = soma/quantidade;
    
} alert (`A soma é ${soma}, a média é ${media}, e você inseriu ${quantidade} números`);



