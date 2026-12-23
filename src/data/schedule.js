// Studio opening hours. Index 0 is Sunday; `null` means closed.
// The master's optional `sessions` list is not needed for a studio.
const weekday = { opens: '09:00', closes: '18:00', sessions: [] };

export const schedule = [null, weekday, weekday, weekday, weekday, weekday, { opens: '10:00', closes: '14:00', sessions: [] }];
