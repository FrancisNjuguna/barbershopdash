"use client"

import { useState, useEffect } from "react"
import { TeamHeader } from "./team-header"
import { BarbersGrid } from "./barbers-grid"
import { AddBarberDialog } from "./add-barber-dialog"
import { BarberScheduleDialog } from "./barber-schedule-dialog"
import { BarberHolidaysDialog } from "./barber-holidays-dialog"
import { toast } from "sonner"

export type Barber = {
  id: string
  name: string
  email: string
  phone: string
  role: string
  specialty: string
  experience: string
  avatar: string
  status: "active" | "on-break" | "off" | "holiday"
  rating: number
  clientsToday: number
  revenueToday: string
  schedule: {
    monday: { start: string; end: string; available: boolean }
    tuesday: { start: string; end: string; available: boolean }
    wednesday: { start: string; end: string; available: boolean }
    thursday: { start: string; end: string; available: boolean }
    friday: { start: string; end: string; available: boolean }
    saturday: { start: string; end: string; available: boolean }
    sunday: { start: string; end: string; available: boolean }
  }
  holidays: Array<{ date: string; reason: string }>
  offDays: string[]
  bio?: string
  instagram?: string
  image?: string
  awards?: string[]
}

export function TeamPageContent() {
  const [barbers, setBarbers] = useState<Barber[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false)
  const [isHolidaysDialogOpen, setIsHolidaysDialogOpen] = useState(false)

  // Fetch barbers from API
  const fetchBarbers = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/barbers')
      const data = await response.json()
      
      if (!response.ok) {
        // Show more detailed error message
        const errorMsg = data.message || data.error || 'Failed to fetch barbers'
        toast.error(errorMsg)
        if (data.message?.includes('import the SQL file')) {
          toast.info('Visit /api/init-db to initialize the database', { duration: 5000 })
        }
        setBarbers([])
        return
      }
      
      setBarbers(data.barbers || [])
      
      // Show info if no barbers found
      if (data.barbers && data.barbers.length === 0) {
        toast.info('No barbers found. Add your first barber!')
      }
    } catch (error: any) {
      console.error('Error fetching barbers:', error)
      toast.error('Failed to load barbers. Check your database connection.')
      setBarbers([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBarbers()
  }, [])

  const handleAddBarber = async (newBarber: Barber | Omit<Barber, "id">) => {
    try {
      // Map image to imageUrl for API
      const barberData = {
        ...newBarber,
        imageUrl: newBarber.image || '',
      }
      // Remove id if it's a new barber (API will generate it)
      const { id, ...dataToSend } = barberData
      
      const response = await fetch('/api/barbers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      })
      if (!response.ok) throw new Error('Failed to create barber')
      toast.success('Barber added successfully')
      await fetchBarbers()
    } catch (error: any) {
      console.error('Error adding barber:', error)
      toast.error('Failed to add barber. Please try again.')
    }
  }

  const handleUpdateBarber = async (updatedBarber: Barber) => {
    try {
      // Map image to imageUrl for API
      const barberData = {
        ...updatedBarber,
        imageUrl: updatedBarber.image || '',
      }
      
      const response = await fetch(`/api/barbers/${updatedBarber.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(barberData),
      })
      if (!response.ok) throw new Error('Failed to update barber')
      toast.success('Barber updated successfully')
      await fetchBarbers()
    } catch (error: any) {
      console.error('Error updating barber:', error)
      toast.error('Failed to update barber. Please try again.')
    }
  }

  const handleDeleteBarber = async (id: string) => {
    if (!confirm('Are you sure you want to delete this barber?')) return
    
    try {
      const response = await fetch(`/api/barbers/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete barber')
      toast.success('Barber deleted successfully')
      await fetchBarbers()
    } catch (error: any) {
      console.error('Error deleting barber:', error)
      toast.error('Failed to delete barber. Please try again.')
    }
  }

  const handleOpenSchedule = (barber: Barber) => {
    setSelectedBarber(barber)
    setIsScheduleDialogOpen(true)
  }

  const handleOpenHolidays = (barber: Barber) => {
    setSelectedBarber(barber)
    setIsHolidaysDialogOpen(true)
  }

  const handleSaveSchedule = async (barberId: string, schedule: Barber["schedule"]) => {
    try {
      const barber = barbers.find((b) => b.id === barberId)
      if (!barber) return

      const response = await fetch(`/api/barbers/${barberId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...barber, schedule }),
      })
      if (!response.ok) throw new Error('Failed to update schedule')
      toast.success('Schedule updated successfully')
      await fetchBarbers()
      setIsScheduleDialogOpen(false)
      setSelectedBarber(null)
    } catch (error: any) {
      console.error('Error updating schedule:', error)
      toast.error('Failed to update schedule. Please try again.')
    }
  }

  const handleSaveHolidays = async (barberId: string, holidays: Barber["holidays"], offDays: Barber["offDays"]) => {
    try {
      const barber = barbers.find((b) => b.id === barberId)
      if (!barber) return

      const response = await fetch(`/api/barbers/${barberId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...barber, holidays, offDays }),
      })
      if (!response.ok) throw new Error('Failed to update holidays')
      toast.success('Holidays updated successfully')
      await fetchBarbers()
      setIsHolidaysDialogOpen(false)
      setSelectedBarber(null)
    } catch (error: any) {
      console.error('Error updating holidays:', error)
      toast.error('Failed to update holidays. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading barbers...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <TeamHeader
        barbers={barbers}
        onAddClick={() => setIsAddDialogOpen(true)}
      />
      
      <BarbersGrid
        barbers={barbers}
        onEdit={(barber) => {
          setSelectedBarber(barber)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteBarber}
        onSchedule={handleOpenSchedule}
        onHolidays={handleOpenHolidays}
      />

      <AddBarberDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        barber={selectedBarber}
        onSave={selectedBarber ? handleUpdateBarber : handleAddBarber}
        onClose={() => {
          setSelectedBarber(null)
          setIsAddDialogOpen(false)
        }}
      />

      {selectedBarber && (
        <>
          <BarberScheduleDialog
            open={isScheduleDialogOpen}
            onOpenChange={setIsScheduleDialogOpen}
            barber={selectedBarber}
            onSave={handleSaveSchedule}
          />
          <BarberHolidaysDialog
            open={isHolidaysDialogOpen}
            onOpenChange={setIsHolidaysDialogOpen}
            barber={selectedBarber}
            onSave={handleSaveHolidays}
          />
        </>
      )}
    </div>
  )
}
