/*- Project-Standards:
- Logging standards
- Naming standards:
    function, method, variable => CAMEL
    class => PASCAL
    folder => KEBAB
    CSS => SNAKE
- Error handling

*/




/*

///////// MIT TASK N

function palindromeCheck(text: string): boolean {
    const reversedText = text.split("").reverse().join("");
    return text === reversedText;

}

console.log(palindromeCheck("non"));
console.log(palindromeCheck("choy"));

*/












/*   ///////// MIT TASK M

function getSquareNumbers(numbers: number[]) {
    const result = [];

    for (const number of numbers) {
        result.push({
            number: number,
            square: number * number
        });
    }
    return result;
}

console.log(getSquareNumbers([5, 10, 8]));
*/

















////// MIT TASK L


/*function reverseSentence(text: string): string {
    const words = text.split(" ");
    const reversedWords: string[] = [];

    for (const word of words) {
        const reversedWord = word.split("").reverse().join("");
        reversedWords.push(reversedWord);
    }
    return reversedWords.join(" ");
}

console.log(reverseSentence("this is gullar"));*/