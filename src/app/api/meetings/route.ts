import { NextRequest, NextResponse } from 'next/server';
import { GoogleCalendarService } from '@/lib/calendar';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { theme, venue, date, timeSlot, peopleInvolved = [], notes } = body;

    // Create calendar event
    const eventResult = await GoogleCalendarService.createMeetingEvent({
      summary: theme,
      description: notes || '',
      startDateTime: `${date}T10:00:00Z`,
      endDateTime: `${date}T11:30:00Z`,
      attendees: peopleInvolved.map((email: string) => ({ email })),
      location: venue
    });

    const newMeeting = {
      id: `meet_${Date.now().toString(36)}`,
      theme,
      venue,
      date,
      timeSlot,
      peopleInvolved,
      summaryNotes: notes,
      calendarSynced: true,
      calendarEventId: eventResult.calendarEventId
    };

    return NextResponse.json({
      message: 'Meeting scheduled & Google Calendar event created.',
      meeting: newMeeting,
      calendarLink: eventResult.htmlLink
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to create meeting event.' }, { status: 500 });
  }
}
