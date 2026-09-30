const businessFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Sao_Paulo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

/** Business calendar date (YYYY-MM-DD) in America/Sao_Paulo. Never compare UTC timestamps lexically. */
export function businessToday(now: Date = new Date()): string {
  return businessFormat.format(now);
}
