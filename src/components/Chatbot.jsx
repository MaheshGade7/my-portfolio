
import React, { useState } from "react";
import chatbotData from "../data/chatbotData";
import "./Chatbot.css";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 Welcome to Mahesh's Portfolio. I'm Ask Mahesh. How can I help you?"
    }
  ]);

  const suggestions = [
    "Tell me about Mahesh",
    "What are his skills?",
    "Show his projects",
    "How can I contact him?"
  ];

  const getBotResponse = (question) => {
    const text = question.toLowerCase();

    const result = chatbotData.find((item) =>
      item.keywords.some((keyword) => text.includes(keyword))
    );

    return result
      ? result.answer
      : "Sorry, I don't have that information yet. You can ask me about Mahesh's skills, education, projects or contact details. 😊";
  };

  const sendMessage = (message = input) => {
    const question = message.trim();

    if (!question) return;

    const userMessage = {
      sender: "user",
      text: question
    };

    const botMessage = {
      sender: "bot",
      text: getBotResponse(question)
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="chatbot-container">

      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open chat"
        >
          💬
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">

            <div className="chatbot-profile">
              <div className="bot-avatar">🤖</div>

              <div>
                <h3>Ask Mahesh</h3>
                <span>● Online Assistant</span>
              </div>
            </div>

            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

          </div>

          <div className="chatbot-messages">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}

            {/* Quick Questions - Always Visible */}

            <div className="suggestion-container">
              <p>Quick questions:</p>

              {suggestions.map((item, index) => (
                <button
                  key={index}
                  className="suggestion-btn"
                  onClick={() => sendMessage(item)}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          <form
            className="chatbot-input"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >

            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button type="submit" aria-label="Send message">
              ➤
            </button>

          </form>

        </div>
      )}

    </div>
  );
}

export default Chatbot;
