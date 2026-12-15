
const convertButton = document.querySelector(".convert-button")
const currencySelectConverted = document.querySelector(".currency-select-converted")
const currencySelectToConvert = document.querySelector(".currency-select-to-convert")
const invertCoinButton = document.querySelector(".invert-coin")

console.log(invertCoinButton)

const inputValue = document.querySelector(".valorConverter")

const currencyInfo = {
    real: {
        name: "Real",
        locale: "pt-BR",
        currency: "BRL",
        flag: "./assets/brasil.png"
    },

    dolar: {
        name: "Dólar Americano",
        locale: "en-US",
        currency: "USD",
        flag: "./assets/usa.png"
    },

    euro: {
        name: "Euro",
        locale: "de-DE",
        currency: "EUR",
        flag: "./assets/euro.png"
    },

    iene: {
        name: "Iene",
        locale: "ja-JP",
        currency: "JPY",
        flag: "./assets/jpn.webp"
    }
}

let currencies = null

// Busca as cotações na API
async function getCurrencies() {

    const response = await fetch(
        "https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,JPY-BRL"
    )

    const data = await response.json()

    currencies = {
        real: 1,
        dolar: Number(data.USDBRL.high),
        euro: Number(data.EURBRL.high),
        iene: Number(data.JPYBRL.high)
    }
}

// Atualiza os valores e informações do card
async function updateResult(amount) {

    try {

        if (!currencies) {
            await getCurrencies()
        }

        const from = currencySelectToConvert.value
        const to = currencySelectConverted.value

        const selectedFrom = currencyInfo[from]
        const selectedTo = currencyInfo[to]

        const convertedValue = amount * currencies[from] / currencies[to]

        // Atualiza moeda de origem
        document.querySelector("#currency-text-to-convert").textContent = selectedFrom.name
        document.querySelector("#currency-flag-to-convert").src = selectedFrom.flag

        // Atualiza moeda de destino
        document.querySelector("#currency-text-converted").textContent = selectedTo.name
        document.querySelector("#currency-flag-converted").src = selectedTo.flag

        // Formata os valores
        document.querySelector("#toConvert").textContent =
            new Intl.NumberFormat(selectedFrom.locale, {
                style: "currency",
                currency: selectedFrom.currency,
                minimumFractionDigits: 2,
                maximumFractionDigits: 4
            }).format(amount)

        document.querySelector("#converted").textContent =
            new Intl.NumberFormat(selectedTo.locale, {
                style: "currency",
                currency: selectedTo.currency,
                minimumFractionDigits: 2,
                maximumFractionDigits: 4
            }).format(convertedValue)

    } catch (error) {
        console.error("Erro ao buscar as cotações:", error)
    }
}

// Conversão pelo botão
function convertValues() {

    const amount = Number(inputValue.value)

    if (inputValue.value.trim() === "" || !Number.isFinite(amount)) {
        return
    }

    updateResult(amount)
}

// Atualiza a prévia quando a moeda de origem muda
function changeCurrencyToConvert() {

    const amount = inputValue.value.trim() === ""
        ? 1
        : Number(inputValue.value)

    updateResult(amount)
}

// Atualiza a prévia quando a moeda de destino muda
function changeCurrencyConverted() {

    const amount = inputValue.value.trim() === ""
        ? 1
        : Number(inputValue.value)

    updateResult(amount)
}

function invertCoins() {
    const temporaryCurrency = currencySelectToConvert.value;

    currencySelectToConvert.value = currencySelectConverted.value

    currencySelectConverted.value = temporaryCurrency

    updateResult(Number(inputValue.value) || 1)
}




// Eventos
currencySelectConverted.addEventListener("change", changeCurrencyConverted)

currencySelectToConvert.addEventListener("change", changeCurrencyToConvert)

convertButton.addEventListener("click", convertValues)

invertCoinButton.addEventListener("click", invertCoins)

// Atualiza a demonstração ao abrir o site
updateResult(100)
