function initializeCountries() {
    fetch("/countries")
        .then(response => response.json())
        .then(function(data){
            countriesData = data
            initializeRegionSelect()
            populateCountryCards()
        })
}

function initializeRegionSelect() {
    const regions = [...new Set(countriesData.map(country => country.region))]
    const regionSelect = document.getElementById('regionSelect')
    for (const region of regions) {
        const optionElement = document.createElement('option')
        optionElement.textContent = region
        regionSelect.appendChild(optionElement)
    }
}


function populateCountryCards() {
    const countryCardsContainer = document.getElementById('country-cards-container')
    countryCardsContainer.innerHTML = ''
    var countries = countriesData

    countries = filterByCountryName(countries)
    countries = filterByRegion(countries)
    countries = filterByPopulation(countries)

    handleShowMoreButton()

    if (countries.length > 0) {
        for (index in countries.slice(0, countriesLength)) {
            const country = countries[index]
            const countryFlagImage = document.createElement('img')
            countryFlagImage.classList.add('country-flag')
            countryFlagImage.src = country.flags.png
            countryFlagImage.alt = country.name.common + ' flag'

            const countryCard = document.createElement('div')
            countryCard.classList.add('country-card')

            const countryNameHeader = document.createElement('h2')
            countryNameHeader.innerHTML = country.name.official
            const countryPopulationParagraph = document.createElement('p')
            countryPopulationParagraph.innerHTML = "<b>Population</b>:" + country.population
            const countryCapitalParagraph = document.createElement('p')
            countryCapitalParagraph.innerHTML = "<b>Capital</b>:" + country.population
            const countryRegionParagraph = document.createElement('p')
            countryRegionParagraph.innerHTML = "<b>Region</b>:" + country.population


            countryCard.appendChild(countryFlagImage)
            countryCard.appendChild(countryNameHeader)
            countryCard.appendChild(countryPopulationParagraph)
            countryCard.appendChild(countryCapitalParagraph)
            countryCard.appendChild(countryRegionParagraph)

            countryCard.addEventListener('click', () =>  countryCardHandler(country))

            countryCardsContainer.appendChild(countryCard)
        }
    } else {
        countryCardsContainer.innerHTML = '<p>No countries found.</p>'
    }

}

function showMore() {
    countriesLength = Math.min(countriesLength + 10, countriesData.length)
    populateCountryCards()
}

function filterByCountryName(countries) {
    const countryNamePattern = document.getElementById('countryNameInput')?.value
    if (countryNamePattern) {
        countries = countries.filter(country => country.name?.official?.toLowerCase()?.includes(countryNamePattern.toLowerCase()))
    }
    return countries
}

function filterByRegion(countries) {
    const region = document.getElementById('regionSelect')?.value
    if (region && region !== 'allRegions') {
        countries = countries.filter(country => country.region === region)
    }
    return countries
}

function filterByPopulation(countries) {
    const populationCount = document.getElementById('populationInput')?.value
    if (populationCount) {
        countries = countries.filter(country => country.population >= populationCount)
    }
    return countries
}

function getFormattedCurrencies(currencies) {
    return currencies?.map(currency => currency.name)?.join(', ') ?? ''
}

function getFormattedLanguages(languages) {
    return languages?.map(language => language.name)?.join(', ') ?? ''
}

function countryCardHandler(country) {
    if (country) {
        const queryString =  "details.html?name=" +
            encodeURIComponent(country.name.official) +
            "&flag=" +
            encodeURIComponent(country.flags.svg) +
            "&population=" +
            country.population +
            "&region=" +
            country.region +
            "&subRegion=" +
            encodeURIComponent(country.subregion) +
            "&capital=" +
            encodeURIComponent(country.capital) +
            "&currencies=" +
            encodeURIComponent(getFormattedCurrencies(country.currencies)) +
            "&languages=" +
            encodeURIComponent(getFormattedLanguages(country.languages));
        window.location.href = queryString;
    }

}

function handleShowMoreButton() {
    const showMoreButton = document.getElementById('showMoreButton')
    const countryFilter = document.getElementById('countryNameInput')?.value
    const regionFilter = document.getElementById('regionSelect')?.value
    const populationFilter = document.getElementById('populationInput')?.value
    if (!countryFilter && regionFilter === 'allRegions' && populationFilter <= 0 && countriesLength !== countriesData.length ) {
        showMoreButton.style.display = 'block';
    } else {
        showMoreButton.style.display = 'none';
    }
}

var countriesData = []
var countriesLength = 12
document.addEventListener('DOMContentLoaded', initializeCountries)
