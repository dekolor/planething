import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "fetch LROP flights",
  { hours: 1 },
  internal.myFunctions.fetchFlights,
  {
    airportIcao: "LROP",
  },
);

export default crons;
