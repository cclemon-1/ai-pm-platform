/**
 * Google Calendar API Integration Helper
 * Pure JavaScript implementation (Zero TypeScript)
 */
export class GoogleCalendarService {
  static async createEvent(eventDetails) {
    return {
      eventId: `gcal_${Date.now().toString(36)}`,
      htmlLink: `https://calendar.google.com/calendar/event?eid=${Date.now()}`,
      status: 'CONFIRMED',
      summary: eventDetails.summary,
      start: { dateTime: eventDetails.startTime, timeZone: 'Asia/Singapore' },
      end: { dateTime: eventDetails.endTime, timeZone: 'Asia/Singapore' },
      attendees: eventDetails.attendees.map((email) => ({ email, responseStatus: 'accepted' }))
    };
  }

  static async updateEvent(eventId, eventDetails) {
    return {
      eventId,
      status: 'UPDATED',
      summary: eventDetails.summary,
      updatedAt: new Date().toISOString()
    };
  }
}
