const pantalon = {
    modelo: "Jeans",
    talle: "40",
    colores: ["azul", "oxido", "negro"],
    enOferta: true
};

function mostrarDetalle({modelo,colores}){
    console.log(`Este ${modelo} viene en ${colores[1]}`)
};

mostrarDetalle(pantalon)