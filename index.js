let metericValue  = document.getElementById('input-value')
const convertBtn = document.getElementById('convert-btn')
let lengthEl = document.getElementById('length-result')
let volumeEl = document.getElementById('volume-result')
let massEl = document.getElementById('mass-result')

function lengthConverter(value) {
    const MTF = value * 3.28084
    const FTM = value / 3.28084
    return `${value} meters = ${MTF.toFixed(3)} feet | ${value} feet = ${FTM.toFixed(3)} meters`
}

function volumeConverter(value) {
    const LGT = value * 0.264172
    const GTL = value / 0.264172
    return `${value} liters = ${LGT.toFixed(3)} gallons | ${value} gallons = ${GTL.toFixed(3)} liters`
}

function massConverter(value) {
    const KTP = value * 2.20462
    const PTK = value / 2.20462
    return `${value} kilos = ${KTP.toFixed(3)} pounds | ${value} pounds = ${PTK.toFixed(3)} kilos`
}

convertBtn.addEventListener('click', function() {
    const value = Number(metericValue.value)

    if (isNaN(value)) return

    lengthEl.textContent = lengthConverter(value)
    volumeEl.textContent = volumeConverter(value)
    massEl.textContent = massConverter(value)
})