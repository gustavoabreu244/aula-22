// // paramento
// function soma(n1, n2)
// {
//     console.log(n1+n2)
// }

// //argumento 
// soma ();

// //---------------------------------\\


// function olaAlguem(nome) 
// {
//  console.log('ola ' + nome)   
// }
//     function estaBem(pergunta)
// {
//     if (pergunta === 's ') {
//         alert ('que bom!')      
//     } else if (pergunta === 'n') {
//         alert ('nao sei oque aconteceu, mais espero que fique melhor')
//     } else {
//         alert ('Resposta nao reconhecida')
//     }
// }

// olaAlguem(prompt('DIGITE SEU NOME'))
// estaBem(prompt('ESTA TUDO BEM ? SE SIM DIGITE (S), SE NAO DIGITE (N)'))

let metroEntrada = Number(prompt('converta metros em centimetro!'))
let condicao = prompt('Deseja converter com em mm (s)/(n)')
let cm = convertMemCM(metroEntrada)

if(condicao === 's')
{
    let mm = convertMemCM(convertMemCM(cm))
    console.log(mm)
}
else
{
    console.log('OK!')
}
function convertMemCM(metro)
{
    let cmConvertido = metro * 100 //o que e essa constante 100?
    alert(metro + 'em cm é =' + cmConvertido)
    return cmConvertido 
}

function convertMemCM(cm){
    let mmConvertido = cm * 10 
    console.log('A conversao de centimetros em milimetros foi de:', mmConvertido)
    return mmConvertido
}