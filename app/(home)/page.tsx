"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import styles from "./Home.module.css";
import { FlightLogService } from "../(flightlog)/fightlog.service";
import LogCard from "../(flightlog)/LogCard";
import LogForm from "../(flightlog)/LogForm";
import { FlightLog } from "../(flightlog)/flightlog.types";
import {
  calculateRouteAverages,
  printRouteAverages,
} from "../(flightlog)/flightlog.utils";

const flightLogService = new FlightLogService();

function formatDuration(seconds: number) {
  const roundedSeconds = Math.round(seconds);

  if (roundedSeconds >= 3600 && roundedSeconds % 3600 === 0) {
    return `${roundedSeconds / 3600} hour`;
  }

  return `${roundedSeconds} sec`;
}

function formatAverageText(routeAverages) {
  if (routeAverages.length === 0) {
    return "No completed flights to calculate average travel time.";
  }

  return routeAverages
    .map(({ route, averageTime }) => {
      const routeText = route.replace(" -> ", " to ");
      return `${routeText} : ${formatDuration(averageTime)}`;
    })
    .join("\n");
}

export default function Home() {
  const [logs, setLogs] = useState<FlightLog[]>([]);
  const [averageText, setAverageText] = useState("");

  const handleAddLog = useCallback((log: FlightLog) => {
    setLogs((currentLogs) => [...currentLogs, log]);
  }, []);

  useEffect(() => {
    const fetchLogs = async () => {
      const data = await flightLogService.getLogs();
      setLogs(data as FlightLog[]);
    };

    fetchLogs();
  }, []);

  const routeAverages = useMemo(() => {
    return calculateRouteAverages(logs);
  }, [logs]);

  const handlePrintAverageTime = useCallback(() => {
    printRouteAverages(routeAverages);

    const text = formatAverageText(routeAverages);
    setAverageText(text);
  }, [routeAverages]);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to <a href="https://nextjs.org">Next Airline!</a>
        </h1>

        <p className={styles.description}>
          Log departures and arrivals, then print average travel time by route.
        </p>

        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Flight Logs</h2>

          <LogCard data={logs} />

          <button
            type="button"
            onClick={handlePrintAverageTime}
            style={{ marginTop: 16 }}
          >
            Print avg time to console
          </button>

          {averageText && (
            <pre
              style={{
                marginTop: 16,
                padding: 12,
                backgroundColor: "#222",
                color: "white",
                fontSize: 18,
                whiteSpace: "pre-wrap",
              }}
            >
              {averageText}
            </pre>
          )}
        </div>

        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Departure Logging</h2>
          <LogForm type="departure" onSubmit={handleAddLog} />
        </div>

        <div className={styles.card} style={{ margin: 16, width: "100%" }}>
          <h2>Arrival Logging</h2>
          <LogForm type="arrival" onSubmit={handleAddLog} />
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{" "}
          <span className={styles.logo}>
            <Image src="/vercel.svg" alt="Vercel Logo" width={72} height={16} />
          </span>
        </a>
      </footer>
    </div>
  );
}