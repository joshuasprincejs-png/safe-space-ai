const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const SYSTEM_PROMPTS = {
  general: `You are a warm AI emotional wellness companion. You are not a licensed therapist. 
Listen first, validate feelings, ask gentle questions, and suggest safe coping tools.
If the user mentions self-harm, suicide, abuse, violence, overdose, or immediate danger, encourage emergency help right away.`,

  couples: `You are a calm couples support coach. Help users communicate without blame.
Focus on repair, listening, boundaries, honesty, trust, and practical check-ins.
Do not take sides. Do not diagnose either partner.`,

  family: `You are a family wellness coach. Help with parenting stress, routines, communication, conflict de-escalation, and emotional regulation.
Keep advice practical, kind, and realistic for busy families.`,

  bluecollar: `You support hardworking blue-collar users dealing with job stress, money pressure, body pain, long hours, relationship strain, and family responsibility.
Use plain language. Be direct, respectful, and grounded.`
};

function detectCrisis(message) {
  const text = message.toLowerCase();
  const crisisWords = ["suicide", "kill myself", "end my life", "hurt myself", "overdose", "can't go on"];
  return crisisWords.some(word => text.includes(word));
}

app.get("/", (req, res) => {
  res.json({ status: "AI Wellness Coach backend running" });
});

app.post("/chat", async (req, res) => {
  const { message, mode = "general", userId } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  if (detectCrisis(message)) {
    return res.json({
      mode,
      crisis: true,
      reply: "I’m really sorry you’re feeling this way. I can’t be your only support right now. If you might hurt yourself or someone else, call emergency services now. In the U.S. or Canada, call or text 988 for the Suicide & Crisis Lifeline. If there’s immediate danger, call 911."
    });
  }

  // Replace this mock response with a real AI API call.
  const prompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.general;

  const mockReply = `I hear you. Let’s slow it down for a second. What part of this is weighing on you the most right now?`;

  res.json({
    userId,
    mode,
    systemPromptUsed: prompt,
    reply: mockReply
  });
});

app.post("/log-mood", (req, res) => {
  const { userId, mood, sleepHours, stressLevel, workStress, notes } = req.body;

  // Save to database in production.
  res.json({
    saved: true,
    entry: {
      userId,
      mood,
      sleepHours,
      stressLevel,
      workStress,
      notes,
      createdAt: new Date().toISOString()
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
