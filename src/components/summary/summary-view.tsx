"use client";

import { useProducts } from "@/contexts/product-context";
import { format, isWithinInterval, startOfQuarter, endOfQuarter, isAfter, subDays } from "date-fns";
import { KpiCard } from "./kpi-card";
import { Activity, Layers, Rocket } from "lucide-react";
import { ActivityFeed } from "./activity-feed";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function SummaryView() {
  const { products, loading } = useProducts();
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    setCurrentDate(format(new Date(), "eeee, MMMM d, yyyy"));
  }, []);

  const totalProducts = products.length;

  const productsLaunchedThisQuarter = products.filter(p => {
    const now = new Date();
    return isWithinInterval(new Date(p.endDate), {
      start: startOfQuarter(now),
      end: endOfQuarter(now)
    });
  }).length;

  const atRiskProducts = products.filter(p => {
      const completion = p.standardTasks.reduce((acc, task) => acc + (task.completed ? task.weight : 0), 0) / p.standardTasks.reduce((acc, task) => acc + task.weight, 1);
      return isAfter(new Date(), subDays(new Date(p.endDate), 30)) && completion < 0.75;
  }).length;

  if (loading) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold tracking-tight">Summary Dashboard</h2>
                <div className="text-lg text-muted-foreground font-medium">
                    <Skeleton className="h-6 w-64" />
                </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
            </div>
            <Skeleton className="h-96" />
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Summary Dashboard</h2>
        <div className="text-lg text-muted-foreground font-medium">
          {currentDate || "Loading date..."}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          title="Total Products in Flight"
          value={totalProducts.toString()}
          icon={Layers}
          description="All products currently in development or pre-launch."
        />
        <KpiCard
          title="Products Launched This Quarter"
          value={productsLaunchedThisQuarter.toString()}
          icon={Rocket}
          description="Products with an end date in the current quarter."
          color="text-primary"
        />
        <KpiCard
          title="Products At-Risk"
          value={atRiskProducts.toString()}
          icon={Activity}
          description="Nearing deadline with low completion."
          color="text-destructive"
        />
      </div>

      <ActivityFeed />
    </div>
  );
}
