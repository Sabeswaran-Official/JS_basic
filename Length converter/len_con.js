// value will calculated from the base on metre
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const outputValue = document.getElementById("outputValue");

const conversionRates = {
    meter: 1,
    kilometer: 0.001,
    centimeter: 100,
    inch: 39.3701,
    foot: 3.28084,
    mile: 0.000621371
};

function convertLength() {
    const value = parseFloat(inputValue.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (isNaN(value)) {
        outputValue.textContent = "Result: --";
        return;
    }

    // Convert to meters first, then to target unit
    const valueInMeters = value / conversionRates[from];
    const convertedValue = valueInMeters * conversionRates[to];

    outputValue.textContent = `Result: ${convertedValue.toFixed(3)} ${to}`;
}

// Add event listeners
inputValue.addEventListener("input", convertLength);
fromUnit.addEventListener("change", convertLength);
toUnit.addEventListener("change", convertLength);
