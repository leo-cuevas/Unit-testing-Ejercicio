const funciones = require("./funciones.js"); //importamos funciones

//------------------------------------------------------------------------------------------------------

//Ejercicio 1 — Calculadora de descuento

//prueba
test("El 20% de descuento de 1000 son 800", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.calcularDescuento(1000, 20)).toBe(800); //.toBe para valores numericos (resultado esperado)
});

//prueba
test("El 10% de descuento de 500 es 450", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.calcularDescuento(500, 10)).toBe(450); //.toBe para valores numericos (resultado esperado)
});

//prueba
test("Porcentaje Invalido", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.calcularDescuento(300, 120)).toBe("Porcentaje invalido"); //.toBe para valores numericos (resultado esperado)
});

//prueba
test("El 0% de descuento de 1000 sigue siendo 1000", () => {
    expect(funciones.calcularDescuento(1000, 0)).toBe(1000);
});

//------------------------------------------------------------------------------------------------------

//Ejercicio 2 — Validación de contraseña

test("Contraseña valida", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.validarPassword("abc12345")).toBeTruthy(); //toBeTruthy es para verdadero (resultado esperado)
});

test("Contraseña invalida. Minimo 8 caracteres", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.validarPassword("abcdef")).toBeFalsy(); //toBeFalsy es para falso (resultado esperado)
});

test("Contraseña valida solo con numeros", () => { //(nombre de la prueba)

    //resultado esperado (funcion(operacion))
    expect(funciones.validarPassword("12345678")).toBeTruthy(); //toBeTruthy es para verdadero (resultado esperado)
});

test("Contraseña inválida si está completamente vacía", () => {
    expect(funciones.validarPassword("")).toBeFalsy();
});

//------------------------------------------------------------------------------------------------------

//Ejercicio 3 — Conversor de temperatura

test("0°C debe convertirse a 32°F", () => {
    expect(funciones.celsiusAFahrenheit(0)).toBe(32);
});

test("25°C debe convertirse a 77°F", () => {
    expect(funciones.celsiusAFahrenheit(25)).toBe(77);
});

test("-10°C debe convertirse a 14°F", () => {
    expect(funciones.celsiusAFahrenheit(-10)).toBe(14);
});

test("36.5°C debe convertirse a 97.7°F", () => {
    expect(funciones.celsiusAFahrenheit(36.5)).toBeCloseTo(97.7); //toBeCloseTo es para comparar números con decimales (puntos flotantes)
});

//------------------------------------------------------------------------------------------------------

//Ejercicio 4 — Verificador de mayoría de edad

test("18 años es mayor, true", () => {
    expect(funciones.esMayorDeEdad(18)).toBeTruthy();
});

test("25 años es mayor, true", () => {
    expect(funciones.esMayorDeEdad(25)).toBeTruthy();
});

test("16 años es menor, false", () => {
    expect(funciones.esMayorDeEdad(16)).toBeFalsy();
});

test("17 años sigue siendo menor de edad, false", () => {
    expect(funciones.esMayorDeEdad(17)).toBeFalsy();
});

//------------------------------------------------------------------------------------------------------

//Ejercicio 5 — Generador de nombre completo

test("Concatena Ana, Martinez con un espacio entre ambos",() => {
    expect(funciones.generarNombreCompleto("Ana", "Martinez")).toBe("Ana Martinez");
});

test("Concatena Luis, Ramirez", () => {
    expect(funciones.generarNombreCompleto("Luis", "Ramirez")).toBe("Luis Ramirez");
});

test("Si falta el apellido, maneja el string vacío limpiamente", () => {
    expect(funciones.generarNombreCompleto("Ana", "")).toBe("Ana");
});

//------------------------------------------------------------------------------------------------------