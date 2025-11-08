let pantalla = document.getElementById('pantalla');
let valorActual = '';

function agregarValor(valor) {
    valorActual += valor;
    pantalla.value = valorActual;
}

function limpiar() {
    valorActual = '';
    pantalla.value = '';
}

function retroceder() {
    valorActual = valorActual.slice(0, -1);
    pantalla.value = valorActual;
}

function calcular() {
    try {
        let resultado = eval(valorActual);
        pantalla.value = resultado;
        valorActual = resultado.toString();
    } catch (error) {
        pantalla.value = 'Error';
        valorActual = '';
    }
}

function calcularRaiz() {
    try {
        let resultado = Math.sqrt(parseFloat(valorActual));
        pantalla.value = resultado;
        valorActual = resultado.toString();
    } catch (error) {
        pantalla.value = 'Error';
        valorActual = '';
    }
}

function calcularPotencia() {
    valorActual += '**';
    pantalla.value = valorActual;
}
