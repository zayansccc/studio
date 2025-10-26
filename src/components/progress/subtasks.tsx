"use client";

import { useProducts } from "@/contexts/product-context";
import type { Product } from "@/lib/types";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ChevronDown, Plus, Trash } from "lucide-react";

interface SubtasksProps {
    product: Product;
}

export function Subtasks({ product }: SubtasksProps) {
    const { addSubtask, updateSubtask, removeSubtask } = useProducts();

    return (
        <Collapsible>
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 -ml-2">
                    <ChevronDown className="h-4 w-4 transition-transform [&[data-state=open]]:rotate-180" />
                    Subtasks ({product.subtasks.filter(st => st.completed).length}/{product.subtasks.length})
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 pt-2 pl-4 border-l-2 ml-2">
                {product.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-2 group">
                        <Checkbox
                            id={`${product.id}-${subtask.id}`}
                            checked={subtask.completed}
                            onCheckedChange={(checked) => updateSubtask(product.id, subtask.id, { completed: !!checked })}
                        />
                        <Input
                            value={subtask.label}
                            onChange={(e) => updateSubtask(product.id, subtask.id, { label: e.target.value })}
                            className="h-8 border-none shadow-none focus-visible:ring-1 bg-transparent"
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive"
                            onClick={() => removeSubtask(product.id, subtask.id)}
                        >
                            <Trash className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
                <Button variant="outline" size="sm" className="gap-1" onClick={() => addSubtask(product.id)}>
                    <Plus className="h-4 w-4" /> Add Subtask
                </Button>
            </CollapsibleContent>
        </Collapsible>
    );
}
