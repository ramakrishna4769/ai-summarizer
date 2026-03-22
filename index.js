import { summarizeText } from "./llm.js";

const input = process.argv[2];

if (!input) {
  console.log(" Please provide input text");
  process.exit(1);
}

async function run() {
  console.log("Processing...\n");

  try {
    const result = await summarizeText(input);

    console.log("RESULT\n");

    console.log("Summary:");
    console.log(result.summary);

    console.log("\nKey Points:");
    result.keyPoints.forEach((p, i) => {
      console.log(`${i + 1}. ${p}`);
    });

    console.log("\nSentiment:");
    console.log(result.sentiment);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

run();