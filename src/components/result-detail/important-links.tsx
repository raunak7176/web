'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export function ImportantLinks() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Important Links</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="outline" asChild>
                    <Link href="#">Official Website <ExternalLink className="w-4 h-4 ml-2" /></Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="#">Download Notification <ExternalLink className="w-4 h-4 ml-2" /></Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/jobs">Check Latest Jobs</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/admit-cards">Check Admit Card</Link>
                </Button>
            </CardContent>
        </Card>
    );
}
