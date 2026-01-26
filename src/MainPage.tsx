import {
  CompassIcon,
  CookingPotIcon,
  ImagePlus,
  Lightbulb,
  Mic,
  Send,
  ShoppingCartIcon,
  User,
} from "lucide-react";
import { useState } from "react";
import type { KeyboardEvent, ChangeEvent } from "react";
import Sidebar from "./Sidebar";

/* 1️⃣ Define explicit types */
type Role = "user" | "ai";

interface Message {
  role: Role;
  text: string;
}

interface ChatResponse {
  reply: string;
}

const MainPage: React.FC = () => {
    const clearMessages = () => setMessages([]); 
 const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);

  const sendPrompt = async (): Promise<void> => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input }),
    });

    const data: ChatResponse = await res.json();

    const aiMessage: Message = {
      role: "ai",
      text: data.reply,
    };

    setMessages((prev) => [...prev, aiMessage]);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      sendPrompt();
    }
  };

  return (
    <>
        <Sidebar onNewChat={clearMessages} /> 
    <div className="flex-[1] min-h-screen pb-[15vh] relative">
      <div className="flex items-center justify-between text-[22px] p-5 text-[#585858]">
        <p>Gemini</p>
        <User />
      </div>

      <div className="max-w-4xl m-auto">
        {messages.length === 0 && (
  <>
    <div className="my-[50px] mx-0 text-[56px] text-[#c4c7c5] font-medium p-5">
      <p><span className="head-text">Hello, Dev</span></p>
      <p>How can I help you today?</p>
    </div>

    <div className="section-group grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 p-5">
      <div className="card">
        <p>Suggest beautiful places to see on an upcoming road trip</p>
        <CompassIcon className="uh-img" />
      </div>
      <div className="card">
        <p>Briefly summarize human evolution</p>
        <Lightbulb className="uh-img" />
      </div>
      <div className="card">
        <p>Help with a recipe</p>
        <CookingPotIcon className="uh-img" />
      </div>
      <div className="card">
        <p>Help with grocery list</p>
        <ShoppingCartIcon className="uh-img" />
      </div>
    </div>
  </>
)}


       <div className="absolute bottom-0 w-full max-w-[900px] m-auto flex flex-col px-5">
  {/* Chat Window */}
  <div className="chat-window flex-1 max-h-[60vh] overflow-y-auto space-y-4 mb-4">
    {messages.map((msg, i) => (
      <div
        key={i}
        className={`p-4 rounded-xl max-w-[80%] ${
          msg.role === "user"
            ? "ml-auto bg-blue-500 text-white"
            : "mr-auto bg-gray-200 text-black"
        }`}
      >
        {msg.text}
      </div>
    ))}
  </div>

  {/* Input Bar */}
  <div className="flex items-center gap-5 bg-[#f0f4f9] py-3 px-5 rounded-[50px]">
    <input
      type="text"
      value={input}
      onChange={handleInputChange}
      onKeyDown={handleKeyDown}
      placeholder="Enter a Prompt"
      className="flex-1 bg-transparent border-none outline-none text-[18px]"
    />
    <div className="flex gap-3">
      <ImagePlus className="cursor-pointer" />
      <Mic className="cursor-pointer" />
      <Send onClick={sendPrompt} className="cursor-pointer" />
    </div>
  </div>

  {/* Footer Note */}
  <p className="text-[13px] my-4 text-center font-light">
    AI makes mistakes
  </p>
</div>
</div>

    </div>
    </>
  );
};

export default MainPage;
