"use strict"

import {generateRandomNumbers, countMatches, buildResultHtml} from "./utils.js";

//=-=-=-=-=-=-=-=-=-=-=Widok aplikacji - obsługa DOM=-=-=-=-=-=-=-=-=-=-=

//Czyści widok wyników.
function onFormReset()
{
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";
}

//Renderuje wynik w #result na podstawie FR3.
function displayResult(randomNumbers, matches)
{
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = buildResultHtml(randomNumbers, matches);
}

//Odczytuje wartości z #num1 … #num6 i konwertuje je przez parseInt.
function getUserInput()
{
    return[
        parseInt(document.getElementById("num1").value),
        parseInt(document.getElementById("num2").value),
        parseInt(document.getElementById("num3").value),
        parseInt(document.getElementById("num4").value),
        parseInt(document.getElementById("num5").value),
        parseInt(document.getElementById("num6").value)
    ];
}

//Obsługuje wysłanie formularza bez przeładowania strony.
function onFormSubmit(e)
{
    e.preventDefault();
    const min = 1;
    const max = 49;
    const count = 6;
    const userNumbers = getUserInput();
    const randomNumbers = generateRandomNumbers(min, max, count);
    const matches = countMatches(userNumbers, randomNumbers);

    displayResult(randomNumbers, matches);
}

document.addEventListener("reset", onFormReset);
document.addEventListener("submit", onFormSubmit);