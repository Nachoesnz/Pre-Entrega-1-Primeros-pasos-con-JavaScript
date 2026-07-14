let nombre = prompt("Ingrese su nombre")
let apellido = prompt("Ingrese su apellido")
let añoNacimiento = parseInt(prompt("Ingrese el año de nacimiento"))

let comidaFavorita = prompt("Cual es tu comida favorita?")

let edad = (2026 - añoNacimiento)

console.log("Bienvenido " + nombre +" "+ apellido + " de " + edad + " años, nos alegramos que tu comida favorita sea " + comidaFavorita + ", es la nuestra tambien!")
