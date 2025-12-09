"use client"

import { Search, Star, CheckCheck } from "lucide-react"
import { cn } from "@/lib/utils"

const chats = [
  {
    id: 1,
    name: "Michael Johnson",
    lastMessage: "Thanks for the great haircut!",
    time: "2m",
    unread: 2,
    online: true,
    starred: true,
  },
  {
    id: 2,
    name: "David Williams",
    lastMessage: "Can I reschedule my appointment?",
    time: "15m",
    unread: 1,
    online: true,
    starred: false,
  },
  {
    id: 3,
    name: "James Brown",
    lastMessage: "What time do you close today?",
    time: "1h",
    unread: 0,
    online: false,
    starred: false,
  },
  {
    id: 4,
    name: "Robert Taylor",
    lastMessage: "Perfect, see you then!",
    time: "2h",
    unread: 0,
    online: false,
    starred: true,
  },
  {
    id: 5,
    name: "Chris Evans",
    lastMessage: "Do you have any openings tomorrow?",
    time: "3h",
    unread: 0,
    online: true,
    starred: false,
  },
  {
    id: 6,
    name: "Tom Harris",
    lastMessage: "Great service as always!",
    time: "1d",
    unread: 0,
    online: false,
    starred: false,
  },
]

interface MessagesListProps {
  selectedChat: number | null
  onSelectChat: (id: number) => void
}

export function MessagesList({ selectedChat, onSelectChat }: MessagesListProps) {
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
        {/* Search */}
        <div className="p-4 border-b border-border/40">
          <div className="relative">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full h-10 pl-10 pr-4 text-sm bg-muted/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        {/* Chats list */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                "w-full p-4 flex items-start gap-3 border-b border-border/20 transition-all hover:bg-muted/30",
                selectedChat === chat.id && "bg-blue-500/5 border-l-2 border-l-blue-500",
              )}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                  {chat.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                {chat.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-card" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-foreground truncate">{chat.name}</span>
                    {chat.starred && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground truncate pr-2">{chat.lastMessage}</p>
                  {chat.unread > 0 ? (
                    <span className="shrink-0 w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {chat.unread}
                    </span>
                  ) : (
                    <CheckCheck className="w-4 h-4 text-blue-500 shrink-0" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
    </div>
  )
}
