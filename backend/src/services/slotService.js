import { getDB } from '../utils/storage.js';

export class SlotService {
  /**
   * Generates time slots between opening and closing time in intervals of slotDurationMinutes
   */
  static getAvailableSlotsForDate(dateStr) {
    const db = getDB();
    const config = db.clinicConfig;

    const dateObj = new Date(dateStr);
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayName = dayNames[dateObj.getDay()];

    // Check if day is a working day
    if (!config.workingDays.includes(dayName)) {
      return {
        available: false,
        reason: `${dayName} is a clinic holiday. Please select another date.`,
        slots: []
      };
    }

    // Check if date is in blocked dates
    if (config.blockedDates && config.blockedDates.includes(dateStr)) {
      return {
        available: false,
        reason: `Clinic is closed on ${dateStr} for scheduled maintenance or holiday.`,
        slots: []
      };
    }

    // Generate slots based on defined shifts (Morning: 11:30-15:00, Evening: 19:30-23:30)
    const duration = config.slotDurationMinutes || 30;
    const shifts = config.shifts || [
      { name: "Morning", start: "11:30", end: "15:00" },
      { name: "Evening", start: "19:30", end: "23:30" }
    ];

    const allSlots = [];

    for (const shift of shifts) {
      const [startH, startM] = shift.start.split(':').map(Number);
      const [endH, endM] = shift.end.split(':').map(Number);
      let currentTotal = startH * 60 + startM;
      const endTotal = endH * 60 + endM;

      while (currentTotal + duration <= endTotal) {
        const hours = Math.floor(currentTotal / 60);
        const minutes = currentTotal % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 === 0 ? 12 : hours % 12;
        const formattedTime = `${String(displayHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;

        allSlots.push({
          time: formattedTime,
          period: shift.name,
          minutesFromMidnight: currentTotal
        });

        currentTotal += duration;
      }
    }

    // Check currently booked or held appointments for this date
    const now = new Date();
    const existing = db.appointments.filter(apt => {
      if (apt.appointmentDate !== dateStr) return false;

      // Confirmed appointments block the slot
      if (apt.status === 'CONFIRMED') return true;

      // Pending payment appointments hold the slot only if within 15-minute hold window
      if (apt.status === 'PENDING_PAYMENT' && apt.slotExpiresAt) {
        return new Date(apt.slotExpiresAt) > now;
      }

      return false;
    });

    const bookedTimes = new Set(existing.map(a => a.timeSlot));

    const finalSlots = allSlots.map(slot => ({
      ...slot,
      isBooked: bookedTimes.has(slot.time)
    }));

    return {
      available: true,
      dayName,
      date: dateStr,
      slots: finalSlots
    };
  }
}
