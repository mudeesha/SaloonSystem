import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function StatsCard({ title, value, icon: Icon }) {
  return (
    <Card className="transition-all hover:shadow-md bg-white dark:bg-gray-900">
      <CardHeader className="flex items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-800 dark:text-gray-200">
          {title}
        </CardTitle>
        {Icon && <Icon className="h-5 w-5 text-gray-800 dark:text-gray-200" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-800 dark:text-gray-200">
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
