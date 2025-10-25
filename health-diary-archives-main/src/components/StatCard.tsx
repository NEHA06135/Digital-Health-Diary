import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  trend?: string;
}

const StatCard = ({ icon: Icon, value, label, trend }: StatCardProps) => {
  return (
    <Card className="border-border hover:shadow-xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 group animate-scale-in">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-accent group-hover:bg-primary/10 transition-colors group-hover:scale-110 duration-300">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
            {trend && (
              <p className="text-xs text-success mt-1 font-medium">{trend}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
