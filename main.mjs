import search from "./search.mjs";
import generateAnswer from "./llm.mjs";

async function main(question) {
    let fact = await search(question); 

    return (fact !== null) ? await generateAnswer(fact, question) : "I don't know";
}

console.log(await main("do you repair bikes"));
console.log(await main("when you guys open"));
console.log(await main("Do You sell vegan pizza"));
console.log(await main("do you have plant based pizza"));
console.log(await main("what are your timings"));