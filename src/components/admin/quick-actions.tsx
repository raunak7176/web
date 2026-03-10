import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const actions = [
    "Add New Job",
    "Add Result",
    "Add Admit Card",
    "Add Answer Key",
]

export function QuickActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map(action => (
                    <Button key={action} size="lg" className="h-14 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                        <PlusCircle className="mr-2 h-5 w-5" />
                        {action}
                    </Button>
                ))}
            </CardContent>
        </Card>
    );
}
