import { ChatOllama } from "@langchain/ollama";

const model = new ChatOllama({
  model: "qwen2.5-coder:1.5b",
});

const result = await model.invoke(["human", "Hello, how are you?"]);
console.log(result);