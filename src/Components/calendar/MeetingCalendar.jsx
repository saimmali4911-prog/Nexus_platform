import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function MeetingCalendar({ onEventsChange }) {
  const [events, setEvents] = useState([]);

  function handleSelect(selectInfo) {
    const title = window.prompt('Enter meeting title:');
    if (!title) return;
    const newEvent = {
      id: String(Date.now()),
      title,
      start: selectInfo.startStr,
      end: selectInfo.endStr,
      status: 'pending',
    };
    const next = [...events, newEvent];
    setEvents(next);
    onEventsChange?.(next);
  }

  function handleEventClick(clickInfo) {
    const action = window.prompt('Type: accept / decline / delete');
    if (!action) return;
    if (action === 'delete') {
      const next = events.filter(e => e.id !== clickInfo.event.id);
      setEvents(next); onEventsChange?.(next);
      return;
    }
    const next = events.map(e => (e.id === clickInfo.event.id ? { ...e, status: action } : e));
    setEvents(next); onEventsChange?.(next);
  }

  return (
    <div style={{ padding: 12 }}>
      <h3>Scheduling / Calendar</h3>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{ start: 'title', center: 'timeGridWeek,timeGridDay,dayGridMonth', end: 'prev,next today' }}
        selectable
        select={handleSelect}
        events={events}
        eventClick={handleEventClick}
        height="auto"
      />
    </div>
  );
}