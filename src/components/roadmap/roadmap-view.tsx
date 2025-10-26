"use client";

import { useProducts } from "@/contexts/product-context";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { GanttChart } from "./gantt-chart";
import { useRef } from "react";
import { exportAsPng } from "@/lib/export";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "../ui/skeleton";

export function RoadmapView() {
  const { products, snapshots, loading } = useProducts();
  const exportRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  const handleExport = () => {
    if (exportRef.current) {
      exportAsPng(exportRef.current, "product-roadmap");
      toast({ title: "Exporting as PNG", description: "Your download will start shortly." });
    }
  };

  if (loading) {
    return (
       <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold tracking-tight">Product Roadmap</h2>
            <Skeleton className="h-10 w-44" />
        </div>
        <Skeleton className="h-[400px]" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">Product Roadmap</h2>
        <Button variant="outline" onClick={handleExport}><Download />Download as Image</Button>
      </div>

      {products.length > 0 ? (
        <div ref={exportRef} className="bg-card p-4 rounded-lg">
          <GanttChart products={products} snapshots={snapshots} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">No Products to Display</h3>
            <p className="text-muted-foreground mt-2">Add products in the "Progress" tab to see them on the roadmap.</p>
        </div>
      )}
    </div>
  );
}
