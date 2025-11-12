"use client";

import { useRef, useState, forwardRef } from "react";
import { useProducts } from "@/contexts/product-context";
import { Button } from "@/components/ui/button";
import { PlusCircle, Save, ChevronLeft, ChevronRight, Printer, CheckSquare, XSquare } from "lucide-react";
import { ProjectCard } from "./project-card";
import { Skeleton } from "@/components/ui/skeleton";
import { exportAsJpg } from "@/lib/export";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const PROJECTS_PER_PAGE = 3;

const ExportWrapper = forwardRef<HTMLDivElement, { children: React.ReactNode, className?: string, style?: React.CSSProperties }>(({ children, ...props }, ref) => {
  return <div ref={ref} {...props}>{children}</div>
});
ExportWrapper.displayName = 'ExportWrapper';

export function ProgressView() {
  const { products, addProduct, saveSnapshot, loading } = useProducts();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [productsToExport, setProductsToExport] = useState<typeof products>([]);
  const [isExporting, setIsExporting] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleSelectionChange = (productId: string, isSelected: boolean) => {
    setSelectedProductIds(prev =>
      isSelected ? [...prev, productId] : prev.filter(id => id !== productId)
    );
  };
  
  const handleExport = async () => {
    const selectedProducts = products.filter(p => selectedProductIds.includes(p.id));
    if (selectedProducts.length === 0) {
      toast({ variant: "destructive", title: "No Products Selected", description: "Please select at least one product to print." });
      return;
    }

    toast({ title: "Preparing Download", description: `Exporting ${selectedProducts.length} selected products...` });

    const CHUNK_SIZE = 3;
    for (let i = 0; i < selectedProducts.length; i += CHUNK_SIZE) {
        const chunk = selectedProducts.slice(i, i + CHUNK_SIZE);
        setProductsToExport(chunk);
        setIsExporting(true);

        await new Promise(resolve => setTimeout(resolve, 100));

        if (exportRef.current) {
            await exportAsJpg(exportRef.current, `product-selection-page-${Math.floor(i / CHUNK_SIZE) + 1}`);
        }
    }

    setIsExporting(false);
    setProductsToExport([]);
  };

  const selectAll = () => {
    setSelectedProductIds(products.map(p => p.id));
  };

  const clearSelection = () => {
    setSelectedProductIds([]);
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight">Project Progress</h2>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-48" />
          </div>
        </div>
        <div className="space-y-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  const totalPages = Math.ceil(products.length / PROJECTS_PER_PAGE);
  const paginatedProducts = products.slice(
    currentPage * PROJECTS_PER_PAGE,
    (currentPage + 1) * PROJECTS_PER_PAGE
  );

  const numSelected = productsToExport.length;

  return (
    <>
      {isExporting && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <div 
              ref={exportRef} 
              className="bg-background p-4"
              style={{ width: '1920px', height: '1080px' }}
            >
              <div className={cn(
                "flex flex-col h-full w-full items-center justify-center gap-4",
                numSelected === 1 && "p-12",
                numSelected === 2 && "p-8",
                numSelected === 3 && "p-6",
              )}>
                 {productsToExport.map(product => (
                  <div key={product.id} className={cn(
                      "w-full flex-shrink-0",
                      numSelected === 1 && "h-full",
                      numSelected === 2 && "h-1/2",
                      numSelected === 3 && "h-1/3",
                  )}>
                      <ProjectCard 
                        product={product} 
                        isExporting={true}
                        isSelected={false}
                        onSelectionChange={() => {}}
                      />
                  </div>
                ))}
              </div>
            </div>
        </div>
      )}

      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight">Project Progress</h2>
          <div className="flex flex-wrap gap-2">
            <Button onClick={addProduct}><PlusCircle />Add Product</Button>
            <Button variant="secondary" onClick={saveSnapshot}><Save />Save Weekly Snapshot</Button>
          </div>
        </div>

         <div className="flex flex-wrap gap-2 items-center">
            <Button variant="outline" onClick={handleExport} disabled={selectedProductIds.length === 0}>
                <Printer />Print the selection ({selectedProductIds.length})
            </Button>
            <Button variant="ghost" onClick={selectAll} disabled={products.length === 0}>
                <CheckSquare /> Select All
            </Button>
            <Button variant="ghost" onClick={clearSelection} disabled={selectedProductIds.length === 0}>
                <XSquare /> Clear Selection
            </Button>
        </div>
        
        {products.length > 0 ? (
          <>
            <div className="space-y-6">
              {paginatedProducts.map((product, index) => (
                <div key={product.id} className="animate-slide-in" style={{ animationDelay: `${index * 100}ms`}}>
                  <ProjectCard 
                    product={product} 
                    isSelected={selectedProductIds.includes(product.id)}
                    onSelectionChange={handleSelectionChange}
                    isExporting={false}
                  />
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 py-4">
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
    </>
  );
}
