import type { ReactNode } from "react";
import { Skeleton } from "./ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { cn } from "@/lib/utils";
interface ChartCardProps {
  loading: boolean;
  title: string;
  className?: string;
  children: ReactNode;
}

export function ChartCard({
  loading,
  title,
  className,
  children,
}: ChartCardProps) {
  return (
    <Card className={cn("min-w-0", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? <Skeleton className="h-64 w-full" /> : children}
      </CardContent>
    </Card>
  );
}
