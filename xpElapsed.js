// TIME MUST BE IN 24-H FORMAT -> 2:00pm = 14:00
const start = "11:13";
const startXP = 134300;

const end = "16:37";
const endXP = 776600;

function xpPerHour(timeStart, timeEnd, xpStart, xpEnd) {
  const minutesElapsed = (start, end) => {
    const [startHours, startMins] = start.split(":").map(Number);
    const [endHours, endMins] = end.split(":").map(Number);

    const startTotalMins = startHours * 60 + startMins;
    const endTotalMins = endHours * 60 + endMins;
    return endTotalMins - startTotalMins;
  };

  const minutes = minutesElapsed(timeStart, timeEnd);
  console.log("minutes elapsed: ", minutes);

  const xpGained = xpEnd - xpStart;
  console.log("xp gained: ", xpGained.toLocaleString("en-US"));

  const xpPerMin = (xpEnd - xpStart) / minutes;
  const xpPerHour = Math.round(xpPerMin * 60);
  const formatted = xpPerHour.toLocaleString("en-US");
  return `-------------------- ${formatted} xp per hour --------------------`;
}

console.log(xpPerHour(start, end, startXP, endXP));
