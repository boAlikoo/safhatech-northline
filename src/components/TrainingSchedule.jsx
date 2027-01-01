import { useState } from 'react';
import { dayName, formatRange, formatTime, weekOrder, weeklyHours } from '../utils/openingHours.js';
import { fill, pick } from '../utils/i18n.js';

export function Status({ status, t, locale, compact = false }) {
  return (
    <span className="opening-status">
      <span className={status.isOpen ? 'status-dot is-open' : 'status-dot'} aria-hidden="true" />
      {status.isOpen ? (compact ? t.openNow : fill(t.openUntil, { time: formatTime(status.closes, locale) })) : t.closedNow}
    </span>
  );
}

export default function TrainingSchedule({ schedule, status, timezone, lang, locale, t }) {
  const range = (start, end) => formatRange(start, end, locale);
  const [selectedDay, setSelectedDay] = useState(null);
  const day = selectedDay ?? status.today;
  const hours = schedule[day];
  const carryover = day === status.today && status.day !== day && status.session;

  return (
    <section id="schedule" className="section schedule-section" aria-labelledby="schedule-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 id="schedule-title">{t.scheduleTitle}</h2>
            <p className="subdued">{fill(t.scheduleNote, { timezone })}</p>
          </div>
          <Status {...{ status, t, locale }} compact />
        </div>
        <dl className="weekly-hours">
          {weeklyHours(schedule, locale, { closed: t.closed, range: t.dayRange }).map((group) => (
            <div key={group.id}><dt>{group.label}</dt><dd>{group.text}</dd></div>
          ))}
        </dl>
        <div className="day-picker" role="group" aria-label={t.chooseDay}>
          {weekOrder.map((index) => (
            <button key={index} type="button" aria-pressed={day === index}
              aria-label={dayName(index, locale) + (index === status.today ? t.todaySuffix : '')}
              onClick={() => setSelectedDay(index)}>
              {dayName(index, locale, 'short')}
              {index === status.today && <span className="today-dot" aria-hidden="true" />}
            </button>
          ))}
        </div>
        <div className="day-heading">
          <h3>{dayName(day, locale)}</h3>
          {day === status.today && <span className="today-label">{t.today}</span>}
          {hours && <span className="day-hours">{range(hours.opens, hours.closes)}</span>}
        </div>
        {carryover && (
          <div className="session-row is-active">
            <span className="session-time">{range(carryover.start, carryover.end)}</span>
            <div><h4>{pick(carryover.name, lang)} <span className="live-label">{t.inProgress}</span></h4><p>{fill(t.continuesFrom, { day: dayName(status.day, locale) })}</p></div>
          </div>
        )}
        {!hours ? (
          <div className="session-row"><span className="session-time">{t.closed}</span><div><h4>{t.facilityClosed}</h4></div></div>
        ) : !hours.sessions?.length ? (
          <div className="session-row"><span className="session-time">{range(hours.opens, hours.closes)}</span><div><h4>{t.openTraining}</h4></div></div>
        ) : hours.sessions.map((session) => {
          const active = status.day === day && status.session?.id === session.id;
          return (
            <div key={session.id} className={'session-row' + (active ? ' is-active' : '')}>
              <span className="session-time">{range(session.start, session.end)}</span>
              <div>
                <h4>{pick(session.name, lang)} {active && <span className="live-label">{t.inProgress}</span>}</h4>
                {pick(session.description, lang) && <p>{pick(session.description, lang)}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
