import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Award, BookUser, Users } from "lucide-react";

const stats = [
    { title: "Total Jobs", value: "1,250", icon: Briefcase, description: "Jobs Posted" },
    { title: "Total Results", value: "340", icon: Award, description: "Results Declared" },
    { title: "Admit Cards", value: "560", icon: BookUser, description: "Cards Released" },
    { title: "Total Users", value: "12,540", icon: Users, description: "Registered Users" },
];

export function DashboardStats() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
