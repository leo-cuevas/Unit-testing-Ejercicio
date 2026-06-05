# Ejercicio de Pruebas Unitarias (Unit Testing) con Jest

Este proyecto contiene una serie de funciones utilitarias en JavaScript y su respectiva suite de pruebas unitarias utilizando el framework Jest. El objetivo principal es asegurar la robustez, el control de errores y el manejo de casos límite en lógica de programación cotidiana.

---

## Resumen de Funciones y Pruebas

A continuación se detalla el comportamiento de cada función, qué valida cada prueba escrita, los datos de entrada utilizados y sus resultados esperados.

### 1. Calculadora de Descuento (calcularDescuento)
* **¿Qué hace?**: Recibe el precio de un producto y un porcentaje de descuento. Retorna el nuevo precio con el descuento aplicado. Si el porcentaje es menor a 0 o mayor a 100, devuelve un mensaje de error.
* **Casos de prueba y Resultados esperados**:
  * Entrada: (1000, 20) -> Esperado: 800 (Caso correcto estándar).
  * Entrada: (500, 10) -> Esperado: 450 (Caso correcto estándar).
  * Entrada: (300, 120) -> Esperado: "Porcentaje invalido" (Caso de error / Porcentaje mayor a 100).
  * Entrada: (1000, 0) -> Esperado: 1000 (Valor límite / Sin descuento).

### 2. Validación de Contraseña (validarPassword)
* **¿Qué hace?**: Verifica si una contraseña cumple con los requisitos mínimos de seguridad: tener al menos 8 caracteres de longitud y contener como mínimo un número.
* **Casos de prueba y Resultados esperados**:
  * Entrada: "abc12345" -> Esperado: true (Contraseña válida con letras y números).
  * Entrada: "abcdef" -> Esperado: false (Contraseña inválida por longitud menor a 8).
  * Entrada: "12345678" -> Esperado: true (Contraseña válida compuesta solo por números).
  * Entrada: "" -> Esperado: false (Caso límite / String completamente vacío).

### 3. Conversor de Temperatura (celsiusAFahrenheit)
* **¿Qué hace?**: Convierte una temperatura dada en grados Celsius (°C) a su equivalente en grados Fahrenheit (°F) usando la fórmula matemática estándar.
* **Casos de prueba y Resultados esperados**:
  * Entrada: 0 -> Esperado: 32 (Punto de congelación).
  * Entrada: 25 -> Esperado: 77 (Temperatura ambiente).
  * Entrada: -10 -> Esperado: 14 (Temperatura bajo cero).
  * Entrada: 36.5 -> Esperado: 97.7 (Caso con decimales / Flotantes).

### 4. Verificador de Mayoría de Edad (esMayorDeEdad)
* **¿Qué hace?**: Determina si una persona es mayor de edad legal (18 años o más) basándose en la edad ingresada.
* **Casos de prueba y Resultados esperados**:
  * Entrada: 18 -> Esperado: true (Valor límite exacto de la mayoría de edad).
  * Entrada: 25 -> Esperado: true (Edad mayor al límite).
  * Entrada: 16 -> Esperado: false (Edad menor al límite).
  * Entrada: 17 -> Esperado: false (Valor límite inmediatamente inferior).

### 5. Generador de Nombre Completo (generarNombreCompleto)
* **¿Qué hace?**: Toma dos cadenas de texto independientes (nombre y apellido) y las concatena en un solo string separado por un espacio intermedio.
* **Casos de prueba y Resultados esperados**:
  * Entrada: ("Ana", "Martinez") -> Esperado: "Ana Martinez" (Concatenación estándar).
  * Entrada: ("Luis", "Ramirez") -> Esperado: "Luis Ramirez" (Concatenación estándar).
  * Entrada: ("Ana", "") -> Esperado: "Ana " (Nota: Revisar sección de problemas encontrados).

---

## Problemas Encontrados y Aprendizajes Durante el Desarrollo

Durante la implementación de la suite de pruebas unitarias se identificaron y solucionaron los siguientes inconvenientes técnicos:

1. **Precisión de Números de Punto Flotante (Decimales)**
   * **Problema**: En el ejercicio 3 (celsiusAFahrenheit), al probar valores decimales como 36.5, el matcher estándar .toBe() corría el riesgo de fallar debido a cómo JavaScript gestiona la precisión binaria de los decimales en memoria.
   * **Solución**: Se sustituyó .toBe() por el matcher específico .toBeCloseTo(), el cual permite comparar números flotantes ignorando pequeñas variaciones de precisión insignificantes.

2. **Errores de Sintaxis en Matchers de Jest**
   * **Problema**: Inicialmente se intentaron usar matchers mal escritos como .toTruthy() en lugar de la sintaxis correcta del framework.
   * **Solución**: Se corrigieron a .toBeTruthy() y .toBeFalsy() para evaluar correctamente las afirmaciones booleanas.

3. **Inconsistencia en Argumentos de Strings**
   * **Problema**: En el ejercicio 5, se estaban enviando los nombres y apellidos juntos en un solo argumento dentro del test ("Ana, Martinez"), provocando que la función no recibiera el segundo parámetro esperado por su firma (nombre, apellido).
   * **Solución**: Se separaron adecuadamente los argumentos por comas fuera de las comillas: funciones.generarNombreCompleto("Ana", "Martinez").

4. **Comportamiento Pendiente de Refactorización (Ejercicio 5 - Caso Límite)**
   * **Problema**: El último test del Ejercicio 5 evalúa enviar un apellido vacío ("Ana", "") esperando que devuelva "Ana". Sin embargo, la función actual implementa la sintaxis `${nombre} ${apellido}`, lo que en realidad retorna "Ana " (con un espacio vacío al final), haciendo que el test falle.
   * **Solución/Mejora**: Para que este test pase en el futuro, se requerirá actualizar la función en funciones.js agregando una validación de control de flujo (if) o aplicando un método .trim() al resultado final para limpiar espacios sobrantes.