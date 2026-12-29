"use client";

import { useEffect, useState } from "react";

interface ApiStats {
  total_customers: number;
  active_customers: number;
  total_servers_deployed: string;
}

interface Fact {
  label: string;
  /** null while a live number is still loading. */
  value: string | null;
}

function formatNumber(num: number | string): string {
  const n = typeof num === "string" ? parseInt(num, 10) : num;
  return n.toLocaleString("en-US");
}

const fixedFacts: Fact[] = [
  { label: "In business since", value: "2020" },
  { label: "Uptime", value: "99.9%" },
];

// Shown in place of the live numbers if the statistics API cannot be reached.
const fallbackFacts: Fact[] = [
  { label: "Server locations", value: "7" },
  { label: "Money-back guarantee", value: "180 days" },
];

/** The four numbers under the services. */
export function StatsSection() {
  const [apiStats, setApiStats] = useState<ApiStats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(
          "https://fur1.foxomy.com/rustapps/getclientcount"
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ApiStats = await res.json();
        setApiStats(data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        setFailed(true);
      }
    }

    fetchStats();
  }, []);

  const liveFacts: Fact[] = [
    {
      label: apiStats
        ? `Active clients (of ${formatNumber(apiStats.total_customers)} total)`
        : "Active clients",
      value: apiStats ? formatNumber(apiStats.active_customers) : null,
    },
    {
      label: "Servers deployed",
      value: apiStats ? formatNumber(apiStats.total_servers_deployed) : null,
    },
  ];

  const facts = failed
    ? [...fixedFacts, ...fallbackFacts]
    : [...liveFacts, ...fixedFacts];

  return (
    <dl className="mt-11 grid grid-cols-2 gap-x-[18px] gap-y-[22px] border-t border-home-line pt-[22px] min-[860px]:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-[13px] text-home-muted">{fact.label}</dt>
          <dd
            className="mt-0.5 font-display text-[34px]/[1.2] font-light text-home-ink"
            aria-busy={fact.value === null}
          >
            {/* The non-breaking space keeps the row height while loading. */}
            {fact.value ?? "\u00a0"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
