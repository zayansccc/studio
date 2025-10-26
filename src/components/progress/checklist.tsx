"use client";

import { useProducts } from "@/contexts/product-context";
import type { Product } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface ChecklistProps {
    product: Product;
}

export function Checklist({ product }: ChecklistProps) {
    const { updateStandardTask } = useProducts();

    return (
        <div className="space-y-3 pt-2">
            {product.standardTasks.map((task) => (
                <div key={task.id} className="flex items-center space-x-3">
                    <Checkbox
                        id={`${product.id}-${task.id}`}
                        checked={task.completed}
                        onCheckedChange={(checked) => updateStandardTask(product.id, task.id, !!checked)}
                    />
                    <Label
                        htmlFor={`${product.id}-${task.id}`}
                        className="text-sm font-normal text-muted-foreground flex-grow cursor-pointer"
                    >
                        {task.label}
                    </Label>
                    <span className="text-xs font-mono text-muted-foreground/70">
                        (w: {task.weight})
                    </span>
                </div>
            ))}
        </div>
    );
}
