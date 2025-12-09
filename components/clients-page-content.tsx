"use client"

import { useState } from "react"
import { ClientsHeader } from "./clients-header"
import { ClientsFilters } from "./clients-filters"
import { ClientsGrid } from "./clients-grid"
import { ClientsSidebar } from "./clients-sidebar"

export function ClientsPageContent() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedClient, setSelectedClient] = useState<string | null>("1")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-5">
      <ClientsHeader />
      <ClientsFilters
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="grid grid-cols-12 gap-5">
        {/* Main Clients Grid/List */}
        <div className="col-span-8">
          <ClientsGrid
            viewMode={viewMode}
            selectedClient={selectedClient}
            onSelectClient={setSelectedClient}
            searchQuery={searchQuery}
          />
        </div>

        {/* Client Details Sidebar */}
        <div className="col-span-4">
          <ClientsSidebar selectedClient={selectedClient} />
        </div>
      </div>
    </div>
  )
}
