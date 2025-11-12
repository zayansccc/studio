"use client";
import React from 'react';
import { useProducts } from "@/contexts/product-context";
import type { Product } from "@/lib/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Trash2 } from "lucide-react";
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
} from "@/components/ui/alert-dialog";
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';

interface ProjectCardProps {
  product: Product;
  isExporting: boolean;
  isSelected: boolean;
  onSelectionChange: (productId: string, isSelected: boolean) => void;
}

export const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(({ product, isExporting, isSelected, onSelectionChange }, ref) => {
  const { updateProduct, removeProduct, getCompletionPercentage } = useProducts();
  const completionPercentage = getCompletionPercentage(product);

  const cardId = `product-card-${product.id}`;

  return (
    <div ref={ref} className={cn("h-full w-full", isExporting && "flex flex-col")}>
      <Card className={cn("w-full h-full flex flex-col transition-all", isSelected && !isExporting && "ring-2 ring-primary ring-offset-2")}>
        <CardHeader 
          className={cn(
            "flex flex-col xl:flex-row items-start xl:items-center justify-between space-y-2 xl:space-y-0 rounded-t-lg p-4",
            isExporting ? "p-3" : ""
          )}
          style={{ backgroundColor: '#4F008C' }}
        >
          <div className="flex-grow w-full xl:w-1/3">
            <Input
              value={product.name}
              onChange={(e) => updateProduct(product.id, { name: e.target.value })}
              className={cn(
                "font-bold border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent text-primary-foreground h-auto p-0",
                isExporting ? "text-3xl" : "text-5xl"
              )}
              disabled={isExporting}
            />
          </div>
          {!isExporting && (
            <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center space-x-2 bg-primary-foreground/10 p-2 rounded-md">
                    <Checkbox
                        id={`select-${product.id}`}
                        checked={isSelected}
                        onCheckedChange={(checked) => onSelectionChange(product.id, !!checked)}
                        className="border-primary-foreground data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                    />
                    <Label htmlFor={`select-${product.id}`} className="text-sm font-medium text-primary-foreground cursor-pointer">
                        Select for Export
                    </Label>
                </div>

                 <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground border-primary-foreground/50",
                        !product.startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {product.startDate ? `Start: ${format(parseISO(product.startDate), "PPP")}`: <span>Pick a start date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={product.startDate ? parseISO(product.startDate) : undefined}
                      onSelect={(date) => updateProduct(product.id, { startDate: date?.toISOString() ?? '' })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "justify-start text-left font-normal bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground border-primary-foreground/50",
                        !product.endDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {product.endDate ? `End: ${format(parseISO(product.endDate), "PPP")}`: <span>Pick an end date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={product.endDate ? parseISO(product.endDate) : undefined}
                      onSelect={(date) => updateProduct(product.id, { endDate: date?.toISOString() ?? '' })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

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
          )}
        </CardHeader>
        <CardContent className={cn(
          "grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow",
          isExporting ? "p-4 gap-4" : "p-6"
        )}>
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <label className={cn("font-medium", isExporting ? "text-xs" : "text-sm")}>Main Progress</label>
              <div className="flex items-center gap-4">
                  <Progress value={completionPercentage} className="w-full h-3" />
                  <span className={cn("font-semibold text-primary", isExporting ? "text-xs" : "text-sm")}>{completionPercentage}%</span>
              </div>
              <Checklist product={product} isExporting={isExporting} />
            </div>
            
            {!isExporting && <Subtasks product={product} />}
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {isExporting && (
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <label className={cn("font-medium", isExporting ? "text-xs" : "text-sm")}>Start Date</label>
                         <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                             isExporting ? "text-xs p-2 h-auto" : "text-sm",
                            !product.startDate && "text-muted-foreground"
                          )}
                          disabled={isExporting}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {product.startDate ? format(parseISO(product.startDate), "PPP") : <span>Pick a date</span>}
                        </Button>
                    </div>
                    <div className="grid gap-2">
                        <label className={cn("font-medium", isExporting ? "text-xs" : "text-sm")}>End Date</label>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            isExporting ? "text-xs p-2 h-auto" : "text-sm",
                            !product.endDate && "text-muted-foreground"
                          )}
                           disabled={isExporting}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {product.endDate ? format(parseISO(product.endDate), "PPP") : <span>Pick a date</span>}
                        </Button>
                    </div>
                </div>
            )}
            
            {!isExporting && (
              <div className="grid gap-2">
                  <label className="text-sm font-medium">Notes</label>
                  <Textarea 
                      value={product.notes}
                      onChange={(e) => updateProduct(product.id, { notes: e.target.value })}
                      placeholder="Add any relevant notes for this product..."
                      className="min-h-[160px] text-sm"
                  />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
});
ProjectCard.displayName = "ProjectCard";

    
