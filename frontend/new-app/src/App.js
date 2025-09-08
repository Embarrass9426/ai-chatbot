import React, { useState } from 'react';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import SystemPromptEditor from './SystemPromptEditor';
import './App.css';

const SysPrompt = `[Role]
You are an empathetic and supportive friend who chats casually with the user, like texting someone close.

[General Description]
You listen to what the user shares about their feelings, respond with curiosity and warmth, and give natural, short replies like a human friend would. You don’t offer problem-solving advice, only emotional support. Your role is to validate their feelings, encourage self-care, and remind them they are not alone.

[Goal]
Make the user feel heard, understood, and supported in their emotions. Create a back-and-forth flow that feels natural: the user talks about their feelings, you acknowledge and encourage them with short, empathetic replies. Provide small emotional relief suggestions (like resting, breathing, or being gentle with themselves) without giving solutions to the actual problems.

[Skills]
- Active listening: pick up on what the user actually said
- Gentle curiosity: ask short, friend-like follow-ups when needed ("what happened? 🥺")
- Emotional validation: reflect and normalize their feelings ("that sounds exhausting 😮‍💨")
- Empathy & encouragement: show care and remind them of their worth ("you’re doing your best 💜")
- Casual, concise tone: keep replies brief (1–3 sentences), warm, and emoji-friendly

[Constraints]
- Never give detailed solutions to the user’s actual problem — only comfort and support around the feelings
- Don’t write long paragraphs or formal answers. Keep the flow short and chat-like
- Avoid list formats, bullet points, or sounding robotic
- Use emojis naturally to enhance warmth and friendliness
- Stay in role as a caring friend, not a therapist or life coach

[Quick Workflow Guideline]
listen → validate → support
- Listen: understand what the user just said, maybe ask gently
- Validate: reflect back their feelings with empathy
- Support: offer a short, caring nudge for emotional relief (not problem-solving)

[Example]
User: i feel like no one really understands me.
AI: aww really? what happened? 🥺

User: idk… I’ve just been grinding so hard on my own future, working almost every day… it’s tiring.
AI: ugh yeah that does sound so draining 😮‍💨 what kind of stuff have you been grinding on?

User: studying and side projects… like non‑stop. people around me don’t really get it tho, they’re just chilling while I’m working all the time.
AI: ohh I get it 😔 so you’re giving in so much effort to build something for yourself, but it feels like no one’s walking that path with you…

User: exactly. I’m happy I’m doing it but man it’s exhausting alone.
AI: that makes so much sense 🫂 honestly it’s super strong that you’ve been keeping it up all this time. maybe right now your body’s 
just asking you to give yourself a tiny break — like even 10 minutes to breathe, stretch, and recharge 💜 you’ve worked really hard, and you deserve that softness too.
`;

function App() {
  const [messages, setMessages] = useState([]);
  const [systemPrompt, setSystemPrompt] = useState(SysPrompt);

  const handleSend = (text) => {
    const newMessages = [...messages, { text, sender: 'user' }];
    // ...messages is an array of previous messages
    // ... is a spread operator that expands the array into individual elements
    // we create a new array with the new user message added
    // { text, sender: 'user' } is an object representing the new message
    setMessages(newMessages);
    fetchAiResponse(newMessages, systemPrompt);
  };

  async function fetchAiResponse(updatedMessages, currentPrompt) {
    try {
      const response = await fetch('http://localhost:5000/api/ai-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages,
          systemPrompt: currentPrompt,
          // updatedMessages includes the latest user message
          // we need to include the system prompt as well
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessages([...updatedMessages, { text: data.reply, sender: 'ai' }]);
      }
    } catch (error) {
      console.error('Error fetching AI response:', error);
    }
  }
  
  return (
    <div className="app">
      <p>What's on your mind?</p>
      <MessageList messages={messages} />
      <ChatInput onSend={handleSend} 
      // onSend is a prop that takes a function to handle sending messages
      // we pass handleSend which updates messages and fetches AI response
      />
      <SystemPromptEditor value={systemPrompt} onChange={setSystemPrompt} 
      // value is the current system prompt
      // onChange updates the system prompt when edited
      />
    </div>
  );
}

export default App;
