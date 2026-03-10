import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "../ui/dropdown-menu";

const recentJobs = [
    { title: "SSC CGL 2026 Recruitment", department: "Staff Selection Commission", date: "2026-07-20", status: "Published" },
    { title: "Railway Group D Vacancy", department: "Railway Recruitment Board", date: "2026-07-19", status: "Published" },
    { title: "IBPS PO Notification", department: "Institute of Banking Personnel", date: "2026-07-18", status: "Draft" },
    { title: "UPSC Civil Services", department: "Union Public Service Commission", date: "2026-07-17", status: "Published" },
    { title: "State Police Constable", department: "State Police Department", date: "2026-07-16", status: "Archived" },
];

export function RecentPosts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Job Posts</CardTitle>
        <CardDescription>A list of recently added job postings.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead className="hidden md:table-cell">Department</TableHead>
              <TableHead className="hidden md:table-cell">Posted Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentJobs.map((job) => (
              <TableRow key={job.title}>
                <TableCell className="font-medium">{job.title}</TableCell>
                <TableCell className="hidden md:table-cell">{job.department}</TableCell>
                <TableCell className="hidden md:table-cell">{job.date}</TableCell>
                <TableCell>
                  <Badge variant={job.status === "Published" ? "default" : "outline"} className={job.status === "Published" ? "bg-green-100 text-green-800" : ""}>
                    {job.status}
                  </Badge>
                </TableCell>
                <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
