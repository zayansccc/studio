"use client";

import { useProducts } from "@/contexts/product-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";

export function ActivityFeed() {
  const { products } = useProducts();

  const recentActivities = products
    .filter(p => p.notes.trim() !== "")
    .sort((a, b) => new Date(b.lastChange).getTime() - new Date(a.lastChange).getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>What's New</CardTitle>
        <CardDescription>Recent notes and updates from your products.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {recentActivities.length > 0 ? (
          recentActivities.map(product => (
            <div key={product.id} className="flex items-start gap-4">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{product.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">
                  Note on <span className="font-bold text-primary">{product.name}</span>
                </p>
                <p className="text-sm text-muted-foreground italic">"{product.notes}"</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(product.lastChange), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No recent notes to display.</p>
        )}
      </CardContent>
    </Card>
  );
}
