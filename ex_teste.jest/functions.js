// funcao para calcular gasto de combustivel por km rodado 
function calculoLitrosPorKm (distancia, tipoCombustivel) {
    let litrosGastos

    
    if(tipoCombustivel === "gasolina") {
        if (distancia > 0){
            litrosGastos = distancia / 16
        }
    } 

    else if (tipoCombustivel === "etanol") {
        litrosGastos = distancia / 11
    } else {
        return "Tipo de combustivel invalido"
    }
  
    return litrosGastos
}

module.exports = {calculoLitrosPorKm}