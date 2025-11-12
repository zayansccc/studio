"use client";

import { useProducts } from "@/contexts/product-context";
import type { Product } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ChecklistProps {
    product: Product;
    isExporting: boolean;
}

export function Checklist({ product, isExporting }: ChecklistProps) {
    const { updateStandardTask } = useProducts();

    return (
        <div className={cn(
            "pt-2",
            isExporting ? "grid grid-cols-2 gap-x-4 gap-y-1" : "space-y-3"
        )}>
            {product.standardTasks.map((task) => (
                <div key={task.id} className="flex items-center space-x-3">
                    <Checkbox
                        id={`${product.id}-${task.id}`}
                        checked={task.completed}
                        onCheckedChange={(checked) => updateStandardTask(product.id, task.id, !!checked)}
                        disabled={isExporting}
                        className={cn(isExporting && "h-3 w-3")}
                    />
                    <Label
                        htmlFor={`${product.id}-${task.id}`}
                        className={cn(
                            "font-normal text-muted-foreground flex-grow cursor-pointer",
                            isExporting ? "text-xs" : "text-sm"
                        )}
                    >
                        {task.label}
                    </Label>
                    <span className={cn(
                        "font-mono text-muted-foreground/70",
                        isExporting ? "text-[10px]" : "text-xs"
                    )}>
                        (w: {task.weight})
                    </span>
                </div>
            ))}
        </div>
    );
}
