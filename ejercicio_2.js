function intentarVenta(stockDisponible, cantidadDeseada) {
  if (cantidadDeseada > stockDisponible) {
    let faltan = cantidadDeseada - stockDisponible;
    console.log("No tenemos stock suficiente, nos faltan " + faltan + " prendas");
    return stockDisponible; // no se descuenta nada
  }


  console.log("Venta aprobada");
  return stockDisponible - cantidadDeseada;
}


resultado1= intentarVenta(10, 15); 
console.log(resultado1)

resultado = intentarVenta(15,8);
console.log(resultado)
