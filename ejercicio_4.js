let precioPrenda;
let cantidad; 



function compra(precioPrenda, cantidad){
    let variableTotal = precioPrenda * cantidad;
    if(cantidad>2){
        variableTotal= variableTotal*0.9
        return variableTotal
    }
    return variableTotal

}

console.log(compra(1000, 3))