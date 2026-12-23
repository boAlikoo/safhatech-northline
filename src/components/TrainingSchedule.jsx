import { useState } from 'react';
import { dayNames, formatRange, formatTime, weekOrder, weeklyHours } from '../utils/openingHours.js';

export function Status({ status, compact = false }) {
  return (
    <span className="opening-status">
      <span className={status.isOpen ? 'status-dot is-open' : 'status-dot'} aria-hidden="true" />
      {status.isOpen ? (compact ? 'Open now' : 'Open until ' + formatTime(status.closes)) : 'Closed now'}
    </span>
  );
}

export default function TrainingSchedule({ schedule, status, timezone }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const day = selectedDay ?? status.today;
  const hours = schedule[day];
  const carryover = day === status.today && status.day !== day && status.session;

  return (
    <section id="schedule" className="section schedule-section" aria-labelledby="schedule-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 id="schedule-title">Weekly schedule</h2>
            <p className="subdued">Opening hours in local time ({timezone}).</p>
          </div>
          <Status status={status} compact />
        </div>
        <dl className="weekly-hours">
          {weeklyHours(schedule).map((group) => (
            <div key={group.id}><dt>{group.label}</dt><dd>{group.text}</dd></div>
          ))}
        </dl>
        <div className="day-picker" role="group" aria-label="Choose a schedule day">
          {weekOrder.map((index) => (
            <button key={index} type="button" aria-pressed={day === index}
              aria-label={dayNames[index] + (index === status.today ? ', today' : '')}
              onClick={() => setSelectedDay(index)}>
              {dayNames[index].slice(0, 3)}
              {index === status.today && <span className="today-dot" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <div className="day-heading">
          <h3>{dayNames[day]}</h3>
          {day === status.today && <span className="today-label">Today</span>}
          {hours && <span className="day-hours">{formatRange(hours.opens, hours.closes)}</span>}
        </div>
        {carryover && (
          <div className="session-row is-active">
            <span className="session-time">{formatRange(carryover.start, carryover.end)}</span>
            <div><h4>{carryover.name} <span className="live-label">In progress</span></h4><p>Continues from {dayNames[status.day]}.</p></div>
          </div>
        )}
        {!hours ? (
          <div className="session-row"><span className="session-time">Closed</span><div><h4>Closed</h4></div></div>
        ) : !hours.sessions?.length ? (
          <div className="session-row"><span className="session-time">{formatRange(hours.opens, hours.closes)}</span><div><h4>Open</h4></div></div>
        ) : hours.sessions.map((session) => {
          const active = status.day === day && status.session?.id === session.id;
          return (
            <div key={session.id} className={'session-row' + (active ? ' is-active' : '')}>
              <span className="session-time">{formatRange(session.start, session.end)}</span>
              <div>
                <h4>{session.name} {active && <span className="live-label">In progress</span>}</h4>
                {session.description && <p>{session.description}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
