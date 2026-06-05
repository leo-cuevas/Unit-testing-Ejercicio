//Ejercicio 1 — Calculadora de descuento

function calcularDescuento(precio, porcentaje) {
    if(porcentaje < 0 || porcentaje > 100){
        return "Porcentaje invalido";
    }
    
    return precio - (precio * porcentaje / 100);
} //calcularDescuento

//--------------------------------------------------------------------------------------------------------

//Ejercicio 2 — Validación de contraseña

function validarPassword(password){

    //verificar la longitud
    if(password.length < 8){
        return false;
    }

    //Verificar si contiene numeros
    let numeros = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    return numeros.some(numero => password.includes(numero)); //.some sirve para preguntar ¿Existe al menos un elemento del arreglo que cumpla una condición?
                                                             //.include es para comprobar si contiene algún valor en específico 
} //validarPassword

//--------------------------------------------------------------------------------------------------------

//Ejercicio 3 — Conversor de temperatura

function celsiusAFahrenheit(celsius) {

        //convierte de °C a °F
        return (celsius * 9 / 5) + 32; 

} //celsiusAFahrenheit


//--------------------------------------------------------------------------------------------------------

//Ejercicio 4 — Verificador de mayoría de edad

function esMayorDeEdad(edad){

    //verifica si es mayor de edad
    if(edad >= 18) {
        return true;
    } else{
        return false;
    }

} //esMayorDeEdad

//--------------------------------------------------------------------------------------------------------

//Ejercicio 5 — Generador de nombre completo

function generarNombreCompleto(nombre, apellido) {
    return `${nombre} ${apellido}`;

} //generarNombreCompleto

//--------------------------------------------------------------------------------------------------------


//exportar funciones
module.exports.calcularDescuento = calcularDescuento;
module.exports.validarPassword = validarPassword;
module.exports.celsiusAFahrenheit = celsiusAFahrenheit;
module.exports.esMayorDeEdad = esMayorDeEdad;
module.exports.generarNombreCompleto = generarNombreCompleto;

