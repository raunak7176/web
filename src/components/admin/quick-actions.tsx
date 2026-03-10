import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";

const actions = [
    { label: "Add New Job", href: "/admin/jobs/new" },
    { label: "Add Result", href: "#" },
    { label: "Add Admit Card", href: "#" },
    { label: "Add Answer Key", href: "#" },
]

export function QuickActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map(action => (
                    <Button key={action.label} size="lg" className="h-14 bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
                        <Link href={action.href}>
                            <PlusCircle className="mr-2 h-5 w-5" />
                            {action.label}
                        </Link>
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
}
