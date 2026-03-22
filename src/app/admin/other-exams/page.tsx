import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminOtherExamsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Manage Other Exams</h1>
                    <p className="text-muted-foreground">
                        View, edit, and create other exams and scholarships.
                    </p>
                </div>
                <Button asChild>
                    <Link href="/admin/other-exams/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Entry
                    </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Entries</CardTitle>
                    <CardDescription>A list of all other exams and scholarships.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Posted Date</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {/* Example Row - Data will be fetched from Firestore */}
                            <TableRow>
                                <TableCell className="font-medium">Navodaya Vidyalaya Class 6 Admission</TableCell>
                                <TableCell><Badge variant="outline">Entrance Exam</Badge></TableCell>
                                <TableCell>2026-08-15</TableCell>
                                <TableCell>...</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
