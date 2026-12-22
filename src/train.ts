function reverseSentence(text: string): string {
    const words = text.split(" ");
    const reversedWords: string[] = [];

    for (const word of words) {
        const reversedWord = word.split("").reverse().join("");
        reversedWords.push(reversedWord);
    }
    return reversedWords.join(" ");
}

console.log(reverseSentence("this is gullar"));