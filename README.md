# AI Text Summarizer CLI

## Overview

This project is a simple command line tool that takes unstructured text and converts it into a structured summary.

The output includes:

* One sentence summary
* Three key points
* Sentiment (positive, neutral, or negative)

---

## Tech Stack

* Node.js
* OpenAI SDK (integration logic included)
* dotenv

---

## Setup Instructions

Step 1: Install dependencies
Run the following command:
npm install

Step 2: Create environment file
Create a file named .env in the project folder and add:
OPENAI_API_KEY=your_api_key_here

Step 3: Run the project
Use this command:
node index.js "your text here"

Example:
node index.js "AI is transforming industries by improving efficiency"

---

## How It Works

Step 1: The user provides input text through the command line

Step 2: The input is passed to a prompt that asks the LLM to return structured JSON

Step 3: The LLM processes the text and returns summary, key points, and sentiment

Step 4: The output is displayed in the terminal

Files used:

* index.js handles input and output
* prompt.js defines the prompt
* llm.js handles the LLM logic

---

## Example Output

Summary:
AI is transforming industries by improving efficiency.

Key Points:

1. AI automates repetitive tasks
2. It improves productivity
3. It is used across many industries

Sentiment:
positive

---

## Note

Due to API quota limitations, a mock response is currently used instead of a live API call.
The integration logic is implemented and can be enabled with a valid API key.

---

## Trade-offs

* Used a command line interface instead of a web interface to keep the solution simple
* Mocked the API response due to quota limitations
* Focused on core functionality instead of advanced features

---

## Future Improvements

* Enable full API integration
* Support file input
* Add a web interface
* Add batch processing
