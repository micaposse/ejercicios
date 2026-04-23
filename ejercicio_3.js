const pantalon = {
    modelo: "Jeans",
    talle: "40",
    color: "azul",
    enOferta: true
};

function mostrarDetalle({modelo,color}){
    console.log(`Este ${modelo} viene en ${color}`)
}

mostrarDetalle(pantalon)