"use strict"

//=-=-=-=-=-=-=-=-=-=-=Logika aplikacji - część techniczna=-=-=-=-=-=-=-=-=-=-=

//Zwraca tablicę count unikalnych liczb całkowitych z domkniętego zakresu [min, max].
function generateRandomNumbers(min, max, count)
{
    const temp = [];

    while(temp.length < count)
    {
        const rnd = Math.floor(Math.random() * (max - min)) + min
        if(!temp.includes(rnd))
        {
            temp.push(rnd);
        }
    }

    return temp;
}

//Zwraca liczbę elementów z userNumbers, które występują w randomNumbers.
function countMatches(userNumbers, randomNumbers)
{
    let matches = 0;

    for(let i = 0; i < userNumbers.length; i++)
    {
        if(randomNumbers.includes(userNumbers[i]))
        {
            matches++;
        }
    }

    return matches;
}

//Zwraca string HTML prezentujący wylosowane liczby oraz komunikat o liczbie trafień.
function buildResultHtml(randomNumbers, matches)
{

    let resultHTML = 
        `<p class="resultTable">
            Wyslosowane liczby: ${randomNumbers.join(", ")}
        </p>`;

    if(matches === 0)
    {
        resultHTML += 
            `<p class="resultTable">
                Brak trafień
            </p>`;
    }
    else
    {
        resultHTML += 
            `<p class="resultTable">
                Liczba trafień: ${matches}
            </p>`;
    }

    return resultHTML;
}

export {generateRandomNumbers, countMatches, buildResultHtml};