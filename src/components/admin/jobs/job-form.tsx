
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import * as z from "zod"
import { cn } from "@/lib/utils"
import React from "react"
import { doc } from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Info,
  Calendar,
  BadgeDollarSign,
  Users,
  GraduationCap,
  ClipboardList,
  Link2,
  Settings,
  Trash2,
  PlusCircle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"

const generateSlug = (title: string) => {
  if (!title) return "";
  return (
    title
      .toLowerCase()
      .replace(/[^\\w\\s-]/g, "") // Remove special chars
      .replace(/\\s+/g, "-") // Replace spaces with hyphens
      .replace(/-+/g, "-") + // Remove multiple hyphens
    `-${new Date().getFullYear()}` // Add current year
  );
};


const jobFormSchema = z.object({
  slug: z.string().min(1, "Slug is required."),
  title: z.string().min(5, { message: "Job title must be at least 5 characters." }),
  organization: z.string().min(3, { message: "Department name is required." }),
  category: z.string({ required_error: "Please select a category." }),
  location: z.string().min(2, { message: "Location is required." }),
  vacancies: z.coerce.number().optional(),
  applicationMode: z.enum(["Online", "Offline"]),
  status: z.enum(["Active", "Draft"]),
  
  description: z.string().optional(),
  applicationStartDate: z.string().optional(),
  applicationEndDate: z.string().min(1, "Last date is required."),
  
  applicationFee: z.object({
    general: z.coerce.number().optional(),
    sc_st: z.coerce.number().optional(),
    female: z.coerce.number().optional(),
    paymentMode: z.string().optional(),
  }).optional(),
  
  ageLimit: z.object({
    min: z.coerce.number().optional(),
    max: z.coerce.number().optional(),
    relaxation: z.string().optional(),
  }).optional(),
  
  qualification: z.string().optional(),

  vacancyDetails: z.array(z.object({
    postName: z.string().min(1, "Post name is required."),
    totalPosts: z.coerce.number().min(1, "Total posts required."),
    eligibility: z.string().min(1, "Eligibility is required."),
  })).optional(),

  selectionProcess: z.string().optional(),
  salaryRange: z.string().optional(),
  howToApply: z.string().optional(),
  
  detailsUrl: z.string().url({ message: "Please enter a valid URL." }),
  websiteUrl: z.string().url({ message: "Please enter a valid URL." }).optional(),
  syllabusUrl: z.string().url({ message: "Please enter a valid URL." }).optional(),

  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(true),
});

type JobFormValues = z.infer<typeof jobFormSchema>

const defaultValues: Partial<JobFormValues> = {
  slug: "",
  applicationMode: "Online",
  status: "Active",
  isNew: true,
  isFeatured: false,
  vacancyDetails: [{postName: "", totalPosts: 0, eligibility: ""}]
};

export function JobForm() {
  const { toast } = useToast()
  const db = useFirestore();

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues,
    mode: "onChange",
  })

  const { fields, append, remove } = useFieldArray({
    name: "vacancyDetails",
    control: form.control,
  })

  const title = form.watch("title");

  React.useEffect(() => {
      const slug = generateSlug(title);
      form.setValue("slug", slug, { shouldValidate: true });
  }, [title, form]);


  function onSubmit(data: JobFormValues) {
    if (!db) {
      toast({
        variant: 'destructive',
        title: 'Database connection failed',
        description: 'Please try again later.',
      });
      return;
    }

    const jobData = {
        ...data,
        postedDate: new Date().toISOString()
    };
    
    const jobRef = doc(db, "jobs", data.slug);
    setDocumentNonBlocking(jobRef, jobData, { merge: true });

    toast({
      title: "Job Published Successfully!",
      description: `"${data.title}" has been posted.`,
    })

    form.reset();
  }
  
  const SectionHeader = ({ icon, title }: { icon: React.ElementType, title: string }) => {
    const Icon = icon;
    return (
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-primary" />
        <span className="font-semibold text-lg">{title}</span>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Accordion type="multiple" defaultValue={["basic-info"]} className="w-full space-y-6">
          
          <AccordionItem value="basic-info">
            <Card>
              <AccordionTrigger className="p-6">
                <SectionHeader icon={Info} title="Basic Job Information" />
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Job Title</FormLabel>
                      <FormControl><Input {...field} placeholder="e.g., SSC CGL Recruitment 2026" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Job Slug (URL)</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="auto-generated-from-title" />
                        </FormControl>
                        <FormDescription>
                          This is the unique URL-friendly ID for the job. It's generated from the title and should be used as the document ID in Firebase.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="organization" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department Name</FormLabel>
                      <FormControl><Input {...field} placeholder="e.g., Staff Selection Commission" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="SSC">SSC</SelectItem>
                          <SelectItem value="Railway">Railway</SelectItem>
                          <SelectItem value="Banking">Banking</SelectItem>
                          <SelectItem value="Defence">Defence</SelectItem>
                          <SelectItem value="Police">Police</SelectItem>
                          <SelectItem value="State Govt">State Government</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="location" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Location</FormLabel>
                      <FormControl><Input {...field} placeholder="e.g., All India" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="vacancies" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Total Vacancies</FormLabel>
                      <FormControl><Input type="number" {...field} placeholder="e.g., 1250" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="applicationMode" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Application Mode</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="Online">Online</SelectItem>
                          <SelectItem value="Offline">Offline</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Draft">Draft</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem className="md:col-span-2">
                        <FormLabel>Job Description</FormLabel>
                        <FormControl><Textarea {...field} placeholder="A brief summary or overview of the job role and responsibilities." /></FormControl>
                        <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </AccordionContent>
            </Card>
          </AccordionItem>
          
          <AccordionItem value="dates">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Calendar} title="Important Dates" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="applicationStartDate" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Application Start Date</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="applicationEndDate" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Application Last Date</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />
                  </div>
               </AccordionContent>
            </Card>
          </AccordionItem>

          <AccordionItem value="fees-age">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={BadgeDollarSign} title="Application Fee & Age Limit" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="applicationFee.general" render={({ field }) => (<FormItem><FormLabel>General / OBC Fee</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="applicationFee.sc_st" render={({ field }) => (<FormItem><FormLabel>SC / ST Fee</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="applicationFee.female" render={({ field }) => (<FormItem><FormLabel>Female Fee</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="applicationFee.paymentMode" render={({ field }) => (<FormItem><FormLabel>Payment Mode</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="ageLimit.min" render={({ field }) => (<FormItem><FormLabel>Minimum Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="ageLimit.max" render={({ field }) => (<FormItem><FormLabel>Maximum Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="ageLimit.relaxation" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Age Relaxation</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>)} />
                 </div>
               </AccordionContent>
            </Card>
          </AccordionItem>

          <AccordionItem value="eligibility">
            <Card>
                <AccordionTrigger className="p-6"><SectionHeader icon={GraduationCap} title="Eligibility & Vacancy Details" /></AccordionTrigger>
                <AccordionContent className="p-6 pt-0 space-y-6">
                    <FormField control={form.control} name="qualification" render={({ field }) => (
                        <FormItem>
                        <FormLabel>Educational Qualification</FormLabel>
                        <FormControl><Textarea {...field} placeholder="Describe the required educational qualifications..." /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )} />

                    <div>
                        <FormLabel>Vacancy Details</FormLabel>
                        <Card className="mt-2">
                            <CardContent className="p-4">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Post Name</TableHead>
                                            <TableHead>Total Posts</TableHead>
                                            <TableHead>Eligibility</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {fields.map((item, index) => (
                                            <TableRow key={item.id}>
                                                <TableCell><FormField control={form.control} name={`vacancyDetails.${index}.postName`} render={({ field }) => <Input {...field} />} /></TableCell>
                                                <TableCell><FormField control={form.control} name={`vacancyDetails.${index}.totalPosts`} render={({ field }) => <Input type="number" {...field} />} /></TableCell>
                                                <TableCell><FormField control={form.control} name={`vacancyDetails.${index}.eligibility`} render={({ field }) => <Input {...field} />} /></TableCell>
                                                <TableCell><Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                        <Button type="button" size="sm" variant="outline" className="mt-2" onClick={() => append({ postName: "", totalPosts: 0, eligibility: "" })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Row
                        </Button>
                    </div>

                </AccordionContent>
            </Card>
          </AccordionItem>

          <AccordionItem value="process">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={ClipboardList} title="Selection, Salary & Application Process" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="selectionProcess" render={({ field }) => (<FormItem><FormLabel>Selection Process</FormLabel><FormControl><Textarea {...field} placeholder="List steps like:&#10;1. Tier 1 Exam&#10;2. Tier 2 Exam" /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="howToApply" render={({ field }) => (<FormItem><FormLabel>How to Apply</FormLabel><FormControl><Textarea {...field} placeholder="List application steps..."/></FormControl></FormItem>)} />
                    <FormField control={form.control} name="salaryRange" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Salary / Pay Scale</FormLabel><FormControl><Input {...field} placeholder="e.g., ₹44,900 – ₹1,42,400 (Pay Level 7)" /></FormControl></FormItem>)} />
               </AccordionContent>
            </Card>
          </AccordionItem>

          <AccordionItem value="links">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Link2} title="Important Links" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 grid md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="detailsUrl" render={({ field }) => (<FormItem><FormLabel>Apply Online / Notification URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                  <FormField control={form.control} name="websiteUrl" render={({ field }) => (<FormItem><FormLabel>Official Website URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
                  <FormField control={form.control} name="syllabusUrl" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Syllabus URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>)} />
               </AccordionContent>
            </Card>
          </AccordionItem>

          <AccordionItem value="display-settings">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Settings} title="Display Settings" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 space-y-4">
                  <FormField control={form.control} name="isFeatured" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>Mark as Featured Job</FormLabel>
                            <FormDescription>Featured jobs appear highlighted at the top of listings.</FormDescription>
                        </div>
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="isNew" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>Show 'NEW' Badge</FormLabel>
                            <FormDescription>Display a 'NEW' badge on the job card.</FormDescription>
                        </div>
                    </FormItem>
                  )} />
               </AccordionContent>
            </Card>
          </AccordionItem>

        </Accordion>
        
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline">Save Draft</Button>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">Publish Job</Button>
        </div>
      </form>
    </Form>
  )
}

    