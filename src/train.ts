//// MIT TASK Q

function hasProperty(
    obj: Record<string, unknown>,
    property: string
): boolean {
    return Object.prototype.hasOwnProperty.call(obj, property);
}

console.log(hasProperty({ name: "BMW" }, "name"));
console.log(hasProperty({ name: "BMW" }, "stage"));









/*  ////// MIT TASK P


function objectToArray(obj: Record<string, unknown>):
    [string, unknown][] {
    return Object.entries(obj);
}

console.log(objectToArray({ a: 10, b: 20 }));

*/




















/*  //// MIT TASK O

function calculateSumOfNumbers(values: unknown[]): number {
    let sum = 0;
    for (const value of values) {

        if (typeof value === "number") {
            sum += value;
        }

    }
    return sum;

}
console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
*/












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