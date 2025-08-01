const input = document.getElementById("value")
const btn = document.getElementById("convert-btn")
const clearBtn = document.getElementById("clear-btn")
let container = document.getElementById("card-container")

function meterFeet(value) {
    let meterToFeet = (value * 3.281).toFixed(3)
    let feetToMeter = (value / 3.281).toFixed(3)
    let st = `${value} meters = ${meterToFeet} feet | ${value} feet = ${feetToMeter} meters`
    return st
}

function literGallon(value) {
    let literToGallon = (value * 0.264).toFixed(3)
    let gallonToLiter = (value / 0.264).toFixed(3)
    let st = `${value} liters = ${literToGallon} gallons | ${value} gallons = ${gallonToLiter} liters`
    return st
}

function kiloPound(value) {
    let kiloToPound = (value * 2.204).toFixed(3)
    let poundToKilo = (value / 2.204).toFixed(3)
    let st = `${value} kilograms = ${kiloToPound} pounds | ${value} pounds = ${poundToKilo} kilograms`
    return st
}

clearBtn.addEventListener("click", () => {
    container.innerHTML = ""
})

btn.addEventListener("click", () => {
    container.innerHTML += 
    `
    <div class="card">
        <h2>Length (Meter/Feet)</h2>
        <p>${meterFeet(Number(input.value))}</p>
    </div>
    `
    container.innerHTML += 
    `<div class="card">
        <h2>Volume (Liters/Gallons)</h2>
        <p>${literGallon(Number(input.value))}</p>
    </div>`
    container.innerHTML += 
    `
    <div class="card">
        <h2>Mass (Kilograms/Pounds)</h2>
        <p>${kiloPound(Number(input.value))}</p>
    </div>
    `
})