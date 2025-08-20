import React from "react";
import "./index.css";
import { useState } from "react";
import { URL } from "./Credentials";

const App = () => {

  const [prompt , setPrompt] = useState('')
  const [answer, setAnswer] = useState(undefined)

  const payLoad = {
    "contents": [
      {
        "parts": [
          {
            "text": prompt
          }
        ]
      }
    ]
  }

  const askQuestion = async() => {
    let response = await fetch(URL, {
      method : "POST",
      body: JSON.stringify(payLoad)
    })

    response = await response.json();
    setAnswer(response.candidates[0].content.parts[0].text)
  }

  return (
    <div className="h-[100vh] w-full bg-zinc-800 flex flex-col items-center justify-center">
      <div className="text-white ">
        {answer}
      </div>
      <div className="w-[35%] bg-zinc-600 flex items-center p-2 rounded-lg">
        <textarea
          className="w-[75%] resize-none border-0 outline-0 bg-transparent text-white overflow-hidden"
          rows={1}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Type your message..."
          onInput={(e) => {
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
        />
        <button className="h-10 w-[25%] bg-zinc-400 ml-2 rounded" onClick={askQuestion}>ASK</button>
      </div>
    </div>
  );
};

export default App;
