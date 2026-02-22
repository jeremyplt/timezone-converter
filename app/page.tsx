"use client";
import { useState, useEffect, useMemo } from "react";

const ZONES = [
  "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
  "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Moscow",
  "Asia/Tokyo", "Asia/Shanghai", "Asia/Kolkata", "Asia/Dubai",
  "Australia/Sydney", "Pacific/Auckland", "America/Sao_Paulo", "Africa/Nairobi",
];

export default function Home() {
  const [baseZone, setBaseZone] = useState("Europe/Paris");
  const [baseTime, setBaseTime] = useState(() => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  });
  const [baseDate, setBaseDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [selectedZones, setSelectedZones] = useState(["America/New_York", "Asia/Tokyo", "America/Los_Angeles", "Europe/London"]);
  const [, setTick] = useState(0);

  useEffect(() => { const i = setInterval(() => setTick((t) => t + 1), 1000); return () => clearInterval(i); }, []);

  const baseDate_ = useMemo(() => {
    const [h, m] = baseTime.split(":").map(Number);
    const d = new Date(baseDate + "T00:00:00");
    d.setHours(h, m, 0, 0);
    return d;
  }, [baseTime, baseDate]);

  const getTimeInZone = (zone: string) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      }).format(baseDate_);
    } catch { return "--:--"; }
  };

  const getDateInZone = (zone: string) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: zone, weekday: "short", month: "short", day: "numeric",
      }).format(baseDate_);
    } catch { return ""; }
  };

  const getOffset = (zone: string) => {
    try {
      const str = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "shortOffset" }).format(baseDate_);
      return str.split(",").pop()?.trim() || "";
    } catch { return ""; }
  };

  const toggleZone = (zone: string) => {
    setSelectedZones(selectedZones.includes(zone) ? selectedZones.filter((z) => z !== zone) : [...selectedZones, zone]);
  };

  const now = new Date();

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">🌍 Timezone Converter</h1>
      <p className="text-gray-400 mb-6">Current local time: {now.toLocaleTimeString()}</p>

      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 mb-6">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-gray-400">Base Timezone</label>
            <select value={baseZone} onChange={(e) => setBaseZone(e.target.value)} className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm mt-1">
              {ZONES.map((z) => <option key={z}>{z}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400">Time</label>
            <input type="time" value={baseTime} onChange={(e) => setBaseTime(e.target.value)} className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm mt-1" />
          </div>
          <div>
            <label className="text-xs text-gray-400">Date</label>
            <input type="date" value={baseDate} onChange={(e) => setBaseDate(e.target.value)} className="w-full bg-gray-800 rounded-lg px-3 py-2 text-sm mt-1" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {ZONES.map((z) => (
          <button key={z} onClick={() => toggleZone(z)} className={`px-2 py-1 rounded text-xs ${selectedZones.includes(z) ? "bg-blue-600" : "bg-gray-800"}`}>
            {z.split("/")[1]?.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {selectedZones.map((zone) => (
          <div key={zone} className="bg-gray-900 rounded-xl p-4 border border-gray-800 flex items-center justify-between">
            <div>
              <div className="font-medium">{zone.split("/")[1]?.replace("_", " ")}</div>
              <div className="text-xs text-gray-500">{zone} {getOffset(zone)}</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-mono font-bold">{getTimeInZone(zone)}</div>
              <div className="text-xs text-gray-400">{getDateInZone(zone)}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
