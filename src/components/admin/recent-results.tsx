import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const recentResults = [
    { name: "SSC CGL Tier 1 Result", exam: "SSC", change: "+19.2%" },
    { name: "UP Police Constable Result", exam: "State Police", change: "+4.5%" },
    { name: "IBPS Clerk Final Result", exam: "Banking", change: "+12.1%" },
    { name: "RRB NTPC Level 5 Result", exam: "Railway", change: "+8.0%" },
]

export function RecentResults() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Results</CardTitle>
                <CardDescription>Recently published results this month.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8">
                {recentResults.map(result => (
                    <div key={result.name} className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                            <AvatarFallback>{result.exam.substring(0,2)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium leading-none">{result.name}</p>
                            <p className="text-sm text-muted-foreground">{result.exam}</p>
                        </div>
                        <div className="ml-auto font-medium">{result.change}</div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
