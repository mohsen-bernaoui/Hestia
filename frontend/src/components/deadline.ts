/** What an offer card says about time: the deadline, which the data really has. */
export const applyBy = (deadline: string | Date) => {
  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) return '';
  const day = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  return date < new Date() ? `Closed ${day}` : `Apply by ${day}`;
};
