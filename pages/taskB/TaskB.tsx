"use client";
import { useState } from "react";

export default function TaskB() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    
    setIsLoading(true);
    setResponse("");

    try {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();

      console.log("api res", data)
      setResponse(data.text);
    } catch (error) {
      setResponse("Error: Could not reach Gemini.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto p-8 font-sans">
      <h1 className="text-2xl font-bold mb-6 text-center">Task B</h1>
      
      <div className="flex gap-2 mb-8">
        <input
          className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <button
          onClick={handleAsk}
          disabled={isLoading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
        >
          {isLoading ? "Thinking..." : "Ask Gemini"}
        </button>
      </div>

      {response && (
        <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
          <p className="whitespace-pre-wrap leading-relaxed text-gray-800">{response}</p>
        </div>
      )}
    </main>
  );
}