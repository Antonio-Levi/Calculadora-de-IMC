function calcular(params) {
    let peso = document.getElementById('peso').value
    let altura = document.getElementById('altura').value

    let alturaMetros = altura / 100

    let imc = peso / (alturaMetros * alturaMetros)
    let imcArredondado = Math.round(imc)
    console.log(imc)
    document.getElementById('valorimc').innerText += " " + Number(imcArredondado)

    if (imcArredondado < 18) {
        document.getElementById('valorPeso').innerText += " " + "Abaixo do peso"
    }
    else if(imcArredondado >= 19 && imcArredondado < 25){
        document.getElementById('valorPeso').innerText += " " + "normal"
    }
    else if(imcArredondado > 25){
        document.getElementById('valorPeso').innerText += " " + "sobrepeso"
    }
}

