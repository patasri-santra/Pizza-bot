import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function generateAnswer(fact, question){

  const interaction = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    input: `fact : ${fact} question : ${question}`,
    system_instruction:` You are a pizza shop assistant. 
                          Give answer to the question only from the fact. 
                          If the fact do not matches the question say I don't know `,
  });
  return interaction.output_text;
}

export default generateAnswer;