"use client";

import type { Product, Snapshot } from "@/lib/types";
import { useProducts } from "@/contexts/product-context";
import { addMonths, differenceInDays, eachMonthOfInterval, endOfMonth, format, isToday, parseISO, startOfMonth } from "date-fns";
import React, { useMemo, Fragment } from "react";

interface GanttChartProps {
    products: Product[];
    snapshots: Snapshot[];
}

export function GanttChart({ products, snapshots }: GanttChartProps) {
    const { getCompletionPercentage } = useProducts();

    const { timeRange, months, totalDays } = useMemo(() => {
        if (products.length === 0) {
            const now = new Date();
            const start = startOfMonth(now);
            const end = endOfMonth(addMonths(now, 5));
            return {
                timeRange: { start, end },
                months: eachMonthOfInterval({ start, end }),
                totalDays: differenceInDays(end, start) + 1,
            };
        }

        const startDates = products.filter(p => p.startDate).map(p => parseISO(p.startDate));
        const endDates = products.filter(p => p.endDate).map(p => parseISO(p.endDate));

        if (startDates.length === 0 || endDates.length === 0) {
            const now = new Date();
            const start = startOfMonth(now);
            const end = endOfMonth(addMonths(now, 5));
            return {
                timeRange: { start, end },
                months: eachMonthOfInterval({ start, end }),
                totalDays: differenceInDays(end, start) + 1,
            };
        }

        const minDate = new Date(Math.min(...startDates.map(d => d.getTime())));
        const maxDate = new Date(Math.max(...endDates.map(d => d.getTime())));

        const start = startOfMonth(minDate);
        const end = endOfMonth(maxDate);
        
        return {
            timeRange: { start, end },
            months: eachMonthOfInterval({ start, end }),
            totalDays: differenceInDays(end, start) + 1,
        };
    }, [products]);

    const latestSnapshot = snapshots.length > 0 ? snapshots[0] : null;

    const getPositionAndWidth = (startDateStr: string, endDateStr: string) => {
        if (!startDateStr || !endDateStr) {
            return { left: '0%', width: '0%' };
        }
        const startDate = parseISO(startDateStr);
        const endDate = parseISO(endDateStr);
        const offset = differenceInDays(startDate, timeRange.start);
        const duration = differenceInDays(endDate, startDate) + 1;

        return {
            left: `${(offset / totalDays) * 100}%`,
            width: `${(duration / totalDays) * 100}%`,
        };
    };
    
    const todayPosition = `${(differenceInDays(new Date(), timeRange.start) / totalDays) * 100}%`;

    return (
        <div className="relative overflow-x-auto">
            {/* Header */}
            <div className="sticky top-0 z-10 grid bg-card" style={{ gridTemplateColumns: `150px 1fr`}}>
                <div className="p-2 border-b border-r font-semibold text-sm">Product</div>
                <div className="relative border-b">
                    <div className="flex h-full">
                        {months.map(month => {
                            const monthDuration = differenceInDays(endOfMonth(month), startOfMonth(month)) + 1;
                            return (
                                <div key={month.toString()} className="p-2 border-r text-center text-xs font-medium text-muted-foreground" style={{ width: `${(monthDuration / totalDays) * 100}%` }}>
                                    {format(month, 'MMM yyyy')}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="relative">
                {/* Background Grid */}
                <div className="absolute inset-0 flex">
                     {months.map(month => {
                        const monthDuration = differenceInDays(endOfMonth(month), startOfMonth(month)) + 1;
                        return (
                            <div key={`grid-${month.toString()}`} className="h-full border-r" style={{ width: `${(monthDuration / totalDays) * 100}%` }} />
                        )
                    })}
                </div>

                {/* Today Marker */}
                <div className="absolute top-0 bottom-0 z-10 w-0.5 bg-primary/50" style={{ left: todayPosition }}>
                    <div className="absolute -top-5 -translate-x-1/2 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">Today</div>
                </div>

                {/* Product Rows */}
                <div className="relative z-0 grid" style={{ gridTemplateColumns: `150px 1fr`}}>
                    {products.map(product => {
                        const { left, width } = getPositionAndWidth(product.startDate, product.endDate);
                        const currentProgress = getCompletionPercentage(product);
                        const lastProgress = latestSnapshot?.products.find(p => p.productId === product.id)?.completion ?? 0;
                        
                        const newProgress = Math.max(0, currentProgress - lastProgress);

                        return (
                            <Fragment key={product.id}>
                                <div className="p-2 border-b border-r text-sm font-medium truncate">{product.name}</div>
                                <div className="relative flex items-center h-12 border-b p-2">
                                    <div className="absolute h-6 rounded bg-secondary" style={{ left, width }}>
                                        <div 
                                            className="absolute h-full rounded bg-accent/50" 
                                            style={{ width: `${lastProgress}%` }}
                                            title={`Last Snapshot: ${lastProgress}%`}
                                        >
                                            <div 
                                                className="absolute h-full rounded bg-accent" 
                                                style={{ width: `${(newProgress/lastProgress) * 100}%`, left: `${100 - (newProgress/lastProgress)*100}%`}}
                                                title={`New Progress: +${newProgress}%`}
                                            />
                                        </div>
                                         <div 
                                            className="absolute h-full rounded bg-accent" 
                                            style={{ width: `${newProgress}%`, left: `${lastProgress}%`}}
                                            title={`New Progress: +${newProgress}%`}
                                        ></div>
                                        <div className="absolute inset-0 flex items-center justify-end pr-2 text-xs font-bold text-white mix-blend-difference">
                                            {currentProgress}%
                                        </div>
                                    </div>
                                </div>
                            </Fragment>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
