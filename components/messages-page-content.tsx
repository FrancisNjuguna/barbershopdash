"use client"

import { useState } from "react"
import { MessagesHeader } from "./messages-header"
import { MessagesList } from "./messages-list"
import { MessagesChat } from "./messages-chat"

export function MessagesPageContent() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1)

  return (
    <div className="space-y-5">
      <MessagesHeader />

      <div className="grid grid-cols-12 gap-5 h-[calc(100vh-280px)]">
        <div className="col-span-4">
          <MessagesList selectedChat={selectedChat} onSelectChat={setSelectedChat} />
        </div>
        <div className="col-span-8">
          <MessagesChat chatId={selectedChat} />
        </div>
      </div>
    </div>
  )
}
