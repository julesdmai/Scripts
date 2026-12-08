function xpPerHour(timeStart, timeEnd, xpStart, xpEnd) {
  const minutesElapsed = (start, end) => {
    const [startHours, startMins] = start.split(':').map(Number);
    const [endHours, endMins] = end.split(':').map(Number);

    const startTotalMins = (startHours * 60) + startMins;
    const endTotalMins = (endHours * 60) + endMins;
    return endTotalMins - startTotalMins;
  };

  const minutes = minutesElapsed(timeStart, timeEnd);
  console.log('minutes elapsed: ', minutes);
  const xpPerMin = (xpEnd - xpStart) / minutes;
  const xpPerHour = xpPerMin * 60;
  const formatted = xpPerHour.toLocaleString('en-US');
  return `${formatted} xp per hour`
}

const start = '10:30'
const end = '11:45';
console.log(xpPerHour(start, end, 0, 100000));