'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { JobResult } from "@/lib/types";

interface ImportantLinksProps {
    result: JobResult;
}

export function ImportantLinks({ result }: ImportantLinksProps) {
    const otherLinks = result.links?.filter(l => 
        !l.title.toLowerCase().includes('merit') && 
        !l.title.toLowerCase().includes('scorecard') &&
        !l.title.toLowerCase().includes('result')
    ) ?? [];

    const hasStaticLinks = true; // For now, let's assume we want to show static links.

    if (otherLinks.length === 0 && !hasStaticLinks) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Important Links</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {otherLinks.map(link => (
                     <Button key={link.title} variant="outline" asChild>
                        <Link href={link.url} target="_blank">
                            {link.title} <ExternalLink className="w-4 h-4 ml-2" />
                        </Link>
                    </Button>
                ))}
                
                {/* Static Links */}
                <Button variant="outline" asChild>
                    <Link href="#">Official Website <ExternalLink className="w-4 h-4 ml-2" /></Link>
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
