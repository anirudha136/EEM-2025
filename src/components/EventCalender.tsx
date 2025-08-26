import React from "react";
import { Calendar, dateFnsLocalizer, Event } from "react-big-calendar";
import {format} from "date-fns/format";
import {parse} from "date-fns/parse";
import {startOfWeek} from "date-fns/startOfWeek";
import {getDay} from "date-fns/getDay";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = {
  "en-US": require("date-fns/locale/en-US"),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events: Event[] = [
  {
    title: "Rally - Candidate A",
    start: new Date(2025, 7, 28, 10, 0),
    end: new Date(2025, 7, 28, 12, 0),
  },
  {
    title: "Public Meeting - Party X",
    start: new Date(2025, 7, 29, 14, 0),
    end: new Date(2025, 7, 29, 16, 0),
  },
];

const EventCalendar: React.FC = () => {
  return (
    <div style={{ height: 400 }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "100%" }}
      />
    </div>
  );
};

export default EventCalendar;
