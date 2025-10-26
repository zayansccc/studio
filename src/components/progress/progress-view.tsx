"use client";

import { useRef, useState, useEffect } from "react";
import { useProducts } from "@/contexts/product-context";
import { Button } from "@/components/ui/button";
import { Download, PlusCircle, Save, ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard } from "./project-card";
import { exportAsPng } from "@/lib/export";
import { useToast } from "@/hooks/use-toast";

const PROJECTS_PER_PAGE = 3;

export function ProgressView() {
  const { products, addProduct, saveSnapshot, loading } = useProducts();
  const { toast } = useToast();
  const exportRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const handleExport = () => {
    if (exportRef.current) {
      exportAsPng(exportRef.current, "product-progress");
      toast({ title: "Exporting as PNG", description: "Your download will start shortly." });
    }
  };

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">Loading Products...</h3>
            <p className="text-muted-foreground mt-2 mb-4">Please wait a moment.</p>
        </div>
    );
  }

  const totalPages = Math.ceil(products.length / PROJECTS_PER_PAGE);
  const paginatedProducts = products.slice(
    currentPage * PROJECTS_PER_PAGE,
    (currentPage + 1) * PROJECTS_PER_PAGE
  );

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Project Progress</h2>
        <div className="flex gap-2">
          <Button onClick={addProduct}><PlusCircle />Add Product</Button>
          <Button variant="secondary" onClick={saveSnapshot}><Save />Save Weekly Snapshot</Button>
          <Button variant="outline" onClick={handleExport}><Download />Download as Image</Button>
        </div>
      </div>
      
      {products.length > 0 ? (
        <>
          <div ref={exportRef} className="space-y-6 bg-background p-4 rounded-lg">
            {paginatedProducts.map((product, index) => (
               <div key={product.id} className="animate-slide-in" style={{ animationDelay: `${index * 100}ms`}}>
                <ProjectCard product={product} />
               </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-end space-x-2 py-4">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevPage}
                disabled={currentPage === 0}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {currentPage + 1} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={goToNextPage}
                disabled={currentPage >= totalPages - 1}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold">No Products Yet</h3>
            <p className="text-muted-foreground mt-2 mb-4">Click "Add Product" to get started.</p>
            <Button onClick={addProduct}><PlusCircle />Add Your First Product</Button>
        </div>
      )}
    </div>
  );
}
