import { FlightLog, RouteAverage } from "./flightlog.types";

const getRouteKey = (from: string, to: string) => `${from} -> ${to}`;

export function calculateRouteAverages(logs: FlightLog[]): RouteAverage[] {
  const pendingDepartures = new Map<string, FlightLog[]>();
  const routeStats = new Map<string, RouteAverage>();

  const sortedLogs = logs
    .filter(
      (log) =>
        log.passengerName &&
        log.airport &&
        Number.isFinite(Number(log.timestamp))
    )
    .sort((a, b) => Number(a.timestamp) - Number(b.timestamp));

  sortedLogs.forEach((log) => {
    if (log.type === "departure") {
      const passengerDepartures = pendingDepartures.get(log.passengerName) ?? [];
      pendingDepartures.set(log.passengerName, [...passengerDepartures, log]);
      return;
    }

    const passengerDepartures = pendingDepartures.get(log.passengerName) ?? [];
    const departure = passengerDepartures.shift();

    if (!departure) {
      return;
    }

    const travelTime = Number(log.timestamp) - Number(departure.timestamp);

    if (travelTime < 0) {
      return;
    }

    const route = getRouteKey(departure.airport, log.airport);

    const current = routeStats.get(route) ?? {
      route,
      totalTime: 0,
      count: 0,
      averageTime: 0,
    };

    const totalTime = current.totalTime + travelTime;
    const count = current.count + 1;

    routeStats.set(route, {
      route,
      totalTime,
      count,
      averageTime: totalTime / count,
    });

    if (passengerDepartures.length === 0) {
      pendingDepartures.delete(log.passengerName);
    } else {
      pendingDepartures.set(log.passengerName, passengerDepartures);
    }
  });

  return Array.from(routeStats.values());
}

export function printRouteAverages(routeAverages: RouteAverage[]) {
  if (routeAverages.length === 0) {
    console.log("No completed flights to calculate average travel time.");
    return;
  }

  console.table(
    routeAverages.map(({ route, averageTime, count }) => ({
      route,
      averageTime,
      count,
    }))
  );
}