"use client"

import { useState } from "react"
import { ServicesHeader } from "./services-header"
import { ServicesGrid } from "./services-grid"
import { ServicesSidebar } from "./services-sidebar"
import { ServicesFilters } from "./services-filters"

export function ServicesPageContent() {
  const [selectedService, setSelectedService] = useState<string | null>("1")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")

  return (
    <div className="space-y-5">
      <ServicesHeader />
      <ServicesFilters categoryFilter={categoryFilter} onCategoryChange={setCategoryFilter} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <ServicesGrid
            categoryFilter={categoryFilter}
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
        </div>

        <div className="col-span-4">
          <ServicesSidebar selectedService={selectedService} />
        </div>
      </div>
    </div>
  )
}
