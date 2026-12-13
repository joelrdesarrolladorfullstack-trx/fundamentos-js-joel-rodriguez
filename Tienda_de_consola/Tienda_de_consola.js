const productos = ["teclado","raton","monitor","auriculares","webcam"];

const stock = [10,25,3,0,7]

const precios = [45.99,19.90,189.00,59.95,34.50];

const pedidoProductos  = ["raton", "monitor", "auriculares", "teclado", "altavoz"];

const pedidoCantidades = [2, 4, 1, 1, 1];

const ticketProductos  = [];

const ticketCantidades = [];

const ticketPrecios    = [];

function calcularImporteLinea(precio,cantidad){ 
    return precio * cantidad;
}

function calcularIVA(precio,porcentajeiva){
    return precio * (porcentajeiva/100);
}

function calcularDescuento(precio,descuento){
    if (precio > 100) {descuento = 10;}
        else if (precio >= 50){descuento = 5;}
            else {descuento = 0;}
    return (precio *(descuento/100))
}

function calcularEnvio(precio){
    let envio = 4.95; 
        if (precio > 50) {envio = 0;}
            else {envio = 4.95;}
    return  envio
}

function buscarProducto(productos,nombre){
    for(let i = 0; i < productos.length; i++){
        if(productos[i] === nombre){
            return i;
        }
    }
    return -1;
}
console.log("=== CATÁLOGO ===");
for (let i = 0; i < productos.length; i++) {
    console.log(productos[i] + " - " + precios[i].toFixed(2) + " € (stock: " + stock[i] + ")");
}

console.log("=== PROCESANDO PEDIDO ===");

for (let i = 0; i < pedidoProductos.length; i++) {
    const nombre   = pedidoProductos[i];
    const cantidad = pedidoCantidades[i];
    const posicion      = buscarProducto(productos, nombre);
    let cantidadServida = 0;

    if (posicion === -1) {
        console.log("AVISO: " + nombre + " no existe en el catálogo");
    } else if (stock[posicion] === 0) 
        {
            console.log("AVISO: " + nombre + " está agotado");
    } else if (cantidad > stock[posicion]) {
        cantidadServida = stock[posicion];
        console.log("AVISO: " + nombre + " solo se han podido servir " + cantidadServida + " unidades");
    } else {
        cantidadServida = cantidad;
        console.log("Pedido: " + nombre + " - " + cantidadServida + " unidades servidas");
    }if (cantidadServida > 0) {
        ticketProductos.push(nombre);
        ticketCantidades.push(cantidadServida);
        ticketPrecios.push(precios[posicion]);
        stock[posicion] = stock[posicion] - cantidadServida;
    }
}
console.log("=== TICKET ===");
let subtotal = 0;

for (let i = 0; i < ticketCantidades.length; i++) {
    const importe = calcularImporteLinea(ticketPrecios[i], ticketCantidades[i]);
    subtotal = subtotal + importe;
    console.log(ticketCantidades[i] + " x " + ticketProductos[i] + " (" + ticketPrecios[i].toFixed(2) + " €) = " + importe.toFixed(2) + " €");
}
const descuento     = calcularDescuento(subtotal);
const baseImponible = subtotal - descuento;
const iva           = calcularIVA(baseImponible, 21);
const envio         = calcularEnvio(baseImponible);
const total         = baseImponible + iva + envio;

console.log("Subtotal: " + subtotal.toFixed(2) + " €");
console.log("Descuento: -" + descuento.toFixed(2) + " €");
console.log("Base imponible: " + baseImponible.toFixed(2) + " €");
console.log("IVA (21%): " + iva.toFixed(2) + " €");

if (envio === 0) {
    console.log("Envio: Gratis");
} else {
    console.log("Envio: " + envio.toFixed(2) + " €");
}

console.log("Total: " + total.toFixed(2) + " €");

console.log("=== STOCK ACTUALIZADO ===");
for (let i = 0; i < productos.length; i++) {
    console.log(productos[i] + ": " + stock[i]);
}
const agotados = [];
for (let i = 0; i < stock.length; i++) {
    if (stock[i] === 0) {
        agotados.push(productos[i]);
    }
}
console.log("Agotados: " + agotados.join(", "));
