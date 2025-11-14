import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function BirthdayWishes() {
  const [messages, setMessages] = useState([
    "Happy Birthday! 🎉",
    "Wishing you an amazing year ahead! ✨",
    "Hope all your dreams come true! 🎂",
  ]);
  const [newMsg, setNewMsg] = useState("");

  const addMessage = () => {
    if (!newMsg.trim()) return;
    setMessages([...messages, newMsg]);
    setNewMsg("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-6 text-purple-700"
      >
        🎉 Happy Birthday! 🎉
      </motion.h1>

      <Card className="w-full max-w-lg bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-4">
        <CardContent>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3 max-h-64 overflow-y-auto pr-2"
          >
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 rounded-xl bg-purple-100 text-purple-800 shadow"
              >
                {msg}
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-4 flex gap-2">
            <input
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              placeholder="Write a birthday wish..."
              className="flex-grow p-2 rounded-xl border border-purple-300 focus:outline-none"
            />
            <Button onClick={addMessage} className="rounded-xl px-4 py-2">
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
