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
    <section className="mt-[34px] border-t border-home-line">
      <div className="mx-auto w-full max-w-[1120px] px-5">
        <dl className="grid grid-cols-2 gap-x-[18px] min-[640px]:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="pt-4 pb-[34px]">
              <dt className="text-[12px] text-home-muted">{fact.label}</dt>
              <dd
                className="font-display text-[28px]/[1.2] font-light text-home-ink"
                aria-busy={fact.value === null}
              >
                {/* The non-breaking space keeps the row height while loading. */}
                {fact.value ?? " "}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
