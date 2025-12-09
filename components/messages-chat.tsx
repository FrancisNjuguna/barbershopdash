"use client"

import { Phone, Video, MoreVertical, Paperclip, Send, Smile, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const messages = [
  { id: 1, sender: "client", text: "Hey! I was wondering if you have any openings this Saturday?", time: "10:30 AM" },
  {
    id: 2,
    sender: "me",
    text: "Hi Michael! Yes, we do have some slots available. What time works best for you?",
    time: "10:32 AM",
  },
  { id: 3, sender: "client", text: "Perfect! Would 2 PM work?", time: "10:33 AM" },
  {
    id: 4,
    sender: "me",
    text: "2 PM is available! Would you like me to book that for you? Marcus will be your barber.",
    time: "10:35 AM",
  },
  { id: 5, sender: "client", text: "Yes please! Marcus is great. Thanks for the great haircut!", time: "10:36 AM" },
]

interface MessagesChatProps {
  chatId: number | null
}

export function MessagesChat({ chatId }: MessagesChatProps) {
  if (!chatId) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl h-full flex items-center justify-center">
        <p className="text-muted-foreground">Select a conversation to start messaging</p>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl h-full flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] via-transparent to-blue-500/[0.02]" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Chat Header */}
        <div className="p-4 border-b border-border/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                MJ
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-card" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Michael Johnson</p>
              <p className="text-xs text-emerald-500">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={cn("flex", message.sender === "me" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[70%] px-4 py-3 rounded-2xl",
                  message.sender === "me"
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-md"
                    : "bg-muted/50 text-foreground rounded-bl-md",
                )}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={cn(
                    "text-[10px] mt-1",
                    message.sender === "me" ? "text-white/60" : "text-muted-foreground",
                  )}
                >
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border/40">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <ImageIcon className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Type a message..."
                className="w-full h-10 pl-4 pr-10 text-sm bg-muted/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50"
              />
              <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0">
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            <Button
              size="sm"
              className="h-10 w-10 p-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
    </div>
  )
}
