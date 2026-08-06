/**
 * Each facility's `metric` is a real, specific spec rather than a
 * sequential 01/02/03 index — the oche distance, table count, and seat
 * count actually mean something to a player sizing up the room, which a
 * plain step-number wouldn't.
 */
export const FACILITIES = [
  {
    metric: "10",
    metricLabel: "Tables",
    title: "Championship Pool",
    description:
      "Ten tables dressed in Strachan tournament baize, fitted and levelled to competition spec.",
    specs: ["Strachan Baize", "Tournament Cloth", "Match Lighting"],
  },
  {
    metric: "2",
    metricLabel: "Full-Size Tables",
    title: "Match-Grade Snooker",
    description:
      "Two full-size snooker tables, precision-fitted for players who take the long game seriously.",
    specs: ["12ft Frame", "Slate Bed", "Precision Fitted"],
  },
  {
    metric: "7'9\u0022",
    metricLabel: "Regulation Oche",
    title: "Darts",
    description:
      "Proper boards at the right distance — a corner that doesn't feel like an afterthought.",
    specs: ["Steel Tip", "Match Boards", "Regulation Oche"],
  },
  {
    metric: "8",
    metricLabel: "Seats, Private Room",
    title: "Poker Room",
    description:
      "A private room for cash games and club nights, set apart from the noise of the main floor.",
    specs: ["Cash Games", "Club Nights", "Private Room"],
  },
];
