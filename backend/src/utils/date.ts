export const addMonths = (date: Date, months = 1) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
};
