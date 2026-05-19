export type FlightLogType = "departure" | "arrival";

export type FlightLog = {
  passengerName: string;
  airport: string;
  timestamp: number;
  type: FlightLogType;
};

export type RouteAverage = {
  route: string;
  totalTime: number;
  count: number;
  averageTime: number;
};