document.addEventListener("DOMContentLoaded", function() {
    const params = new URLSearchParams(window.location.search);
    const countryName = params.get("name");
    const flagImage = params.get("flag");
    const population = params.get("population");
    const region = params.get("region");
    const subRegion = params.get("subRegion");
    const capital = params.get("capital");
    const currencies = params.get("currencies");
    const languages = params.get("languages");

    const countryNameHeader = document.createElement('h1');
    countryNameHeader.textContent = countryName;

    const flagImageElement = document.createElement('img');
    flagImageElement.setAttribute('src', flagImage);
    flagImageElement.setAttribute('alt', countryName);
    flagImageElement.setAttribute('id', 'countryDetailsFlag');
    flagImageElement.classList.add('country-details-flag');

    const populationParagraph = document.createElement('p');
    populationParagraph.innerHTML = "<b>Population</b>:" + population;

    const regionParagraph = document.createElement('p');
    regionParagraph.innerHTML = "<b>Region</b>:" + region;

    const subRegionParagraph = document.createElement('p');
    subRegionParagraph.innerHTML = "<b>Sub region</b>:" + subRegion;

    const capitalParagraph = document.createElement('p');
    capitalParagraph.innerHTML = "<b>Capital</b>:" + capital;

    const currenciesParagraph = document.createElement('p');
    currenciesParagraph.innerHTML = "<b>Currencies</b>:" + currencies;

    const languagesParagraph = document.createElement('p');
    languagesParagraph.innerHTML = "<b>Languages</b>:" + languages;

    const mainBlock = document.querySelector('.country-details')

    const contentDiv = document.createElement('div')

    contentDiv.appendChild(countryNameHeader)
    contentDiv.appendChild(flagImageElement)
    contentDiv.appendChild(populationParagraph)
    contentDiv.appendChild(regionParagraph)
    contentDiv.appendChild(subRegionParagraph)
    contentDiv.appendChild(currenciesParagraph)
    contentDiv.appendChild(languagesParagraph)

    mainBlock.appendChild(contentDiv)
})

function backButtonHandler() {
    window.history.back();
}