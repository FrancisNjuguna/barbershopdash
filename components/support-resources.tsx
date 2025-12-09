"use client"

import { Book, Video, FileText, ExternalLink, MessageCircle, Mail, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const resources = [
  { title: "Getting Started Guide", type: "article", icon: Book, link: "#" },
  { title: "Video Tutorials", type: "video", icon: Video, link: "#" },
  { title: "API Documentation", type: "docs", icon: FileText, link: "#" },
]

const contactMethods = [
  { method: "Live Chat", description: "Available 24/7", icon: MessageCircle, action: "Start Chat" },
  { method: "Email Support", description: "support@trimz.com", icon: Mail, action: "Send Email" },
  { method: "Phone Support", description: "+1 (555) 123-4567", icon: Phone, action: "Call Now" },
]

export function SupportResources() {
  return (
    <div className="space-y-5">
      {/* Quick Resources */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.02] via-transparent to-cyan-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-600/10">
                <Book className="w-4 h-4 text-cyan-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Quick Resources</h3>
            </div>
          </div>

          <div className="p-4 space-y-2">
            {resources.map((resource) => (
              <a
                key={resource.title}
                href={resource.link}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <resource.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{resource.title}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </div>

      {/* Contact Methods */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.02] via-transparent to-cyan-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-600/10">
                <MessageCircle className="w-4 h-4 text-cyan-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Contact Us</h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {contactMethods.map((contact) => (
              <div key={contact.method} className="p-3 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <contact.icon className="w-4 h-4 text-cyan-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{contact.method}</p>
                    <p className="text-[10px] text-muted-foreground">{contact.description}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full h-8 text-xs bg-transparent">
                  {contact.action}
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </div>

      {/* Support Hours */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-cyan-500/10 via-card to-card/80 backdrop-blur-xl p-4">
        <div className="flex items-center gap-3 mb-3">
          <Clock className="w-5 h-5 text-cyan-600" />
          <h3 className="text-sm font-semibold text-foreground">Support Hours</h3>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Mon - Fri</span>
            <span className="font-medium text-foreground">9 AM - 8 PM EST</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sat - Sun</span>
            <span className="font-medium text-foreground">10 AM - 6 PM EST</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border/30">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs text-emerald-600 font-medium">Support is currently online</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </div>
    </div>
  )
}
