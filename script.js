let resultados = document.getElementById("resultados")
let gradosCelsius = document.getElementById("inputCelsius");

function calcularFahrenheit(gradosCelsius){
    return (gradosCelsius * 1.8) + 32;
}

function calcularKelvin(gradosCelsius){
    return gradosCelsius + 273.15;
}

gradosCelsius.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        let gradosCelsiusFloat = parseFloat(gradosCelsius.value)
        let gradosFahrenheit = calcularFahrenheit(gradosCelsiusFloat)
        let gradosKelvin = calcularKelvin(gradosCelsiusFloat)
        resultados.innerHTML = `Grados Fahrenheit: ${gradosFahrenheit}
        Grados Kelvin: ${gradosKelvin}`

    }
});