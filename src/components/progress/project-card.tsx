"use client";

import { useRef } from "react";
import { useProducts } from "@/contexts/product-context";
import type { Product } from "@/lib/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Trash2, Download } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import { Checklist } from "./checklist";
import { Subtasks } from "./subtasks";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { exportAsPng } from "@/lib/export";
import { useToast } from "@/hooks/use-toast";

interface ProjectCardProps {
  product: Product;
}

export function ProjectCard({ product }: ProjectCardProps) {
  const { updateProduct, removeProduct, getCompletionPercentage } = useProducts();
  const completionPercentage = getCompletionPercentage(product);
  const cardRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleExport = () => {
    if (cardRef.current) {
      exportAsPng(cardRef.current, `product-${product.name}`);
      toast({ title: "Exporting as PNG", description: "Your download will start shortly." });
    }
  };

  return (
    <Card className="w-full" ref={cardRef}>
      <CardHeader 
        className="flex flex-row items-center justify-between space-y-0 rounded-t-lg p-4"
        style={{ backgroundColor: '#4F008C' }}
      >
          <Input
            value={product.name}
            onChange={(e) => updateProduct(product.id, { name: e.target.value })}
            className="text-5xl font-bold border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent w-2/3 text-primary-foreground"
          />
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleExport} className="text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
              <Download className="h-4 w-4" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-destructive/80 hover:text-destructive-foreground">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the product
                    "{product.name}" and all of its data.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => removeProduct(product.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </CardHeader>
      <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Main Progress</label>
            <div className="flex items-center gap-4">
                <Progress value={completionPercentage} className="w-full h-3" />
                <span className="text-sm font-semibold text-primary">{completionPercentage}%</span>
            </div>
            <Checklist product={product} />
          </div>
          
          <Subtasks product={product} />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                  <label className="text-sm font-medium">Start Date</label>
                   <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !product.startDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {product.startDate ? format(parseISO(product.startDate), "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={parseISO(product.startDate)}
                        onSelect={(date) => updateProduct(product.id, { startDate: date?.toISOString() ?? '' })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
              </div>
              <div className="grid gap-2">
                  <label className="text-sm font-medium">End Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !product.endDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {product.endDate ? format(parseISO(product.endDate), "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={parseISO(product.endDate)}
                        onSelect={(date) => updateProduct(product.id, { endDate: date?.toISOString() ?? '' })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
              </div>
          </div>
          
          <div className="grid gap-2">
              <label className="text-sm font-medium">Notes</label>
              <Textarea 
                  value={product.notes}
                  onChange={(e) => updateProduct(product.id, { notes: e.target.value })}
                  placeholder="Add any relevant notes for this product..."
                  className="min-h-[160px] text-sm"
              />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
