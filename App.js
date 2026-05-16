import React, { useState } from "react";
import { SafeAreaView, View, Text, TextInput, Button, ScrollView, TouchableOpacity } from "react-native";

const API_URL = "http://localhost:3000";

const modes = [
  { key: "general", label: "Talk" },
  { key: "couples", label: "Couples" },
  { key: "family", label: "Family" },
  { key: "bluecollar", label: "Work Stress" }
];

export default function App() {
  const [mode, setMode] = useState("general");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "ai", text: "I’m here with you. What’s been weighing on you today?" }
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = message;
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode, userId: "demo-user" })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: "ai", text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "ai", text: "Connection error. Make sure the backend is running." }]);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>SafeSpace AI</Text>
      <Text style={{ marginBottom: 12 }}>AI emotional support, not a licensed therapist.</Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 12 }}>
        {modes.map(item => (
          <TouchableOpacity
            key={item.key}
            onPress={() => setMode(item.key)}
            style={{
              padding: 10,
              marginRight: 8,
              marginBottom: 8,
              borderWidth: 1,
              borderRadius: 10,
              backgroundColor: mode === item.key ? "#ddd" : "#fff"
            }}
          >
            <Text>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1, borderWidth: 1, borderRadius: 10, padding: 10 }}>
        {messages.map((m, index) => (
          <View key={index} style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: "bold" }}>{m.role === "user" ? "You" : "Coach"}</Text>
            <Text>{m.text}</Text>
          </View>
        ))}
      </ScrollView>

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Type what you’re feeling..."
        style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginTop: 12 }}
      />
      <Button title="Send" onPress={sendMessage} />
    </SafeAreaView>
  );
}
