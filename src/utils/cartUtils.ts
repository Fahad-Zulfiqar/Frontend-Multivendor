export const addDecimal = (num: number) => {
  return (Math.round(num * 100) / 100).toFixed(0);
};
