"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import * as z from "zod"
import { cn } from "@/lib/utils"
import React from "react"
import { doc, serverTimestamp, setDoc } from "firebase/firestore"
import { useFirestore } from "@/firebase"
import { notifyGoogleIndexing } from "@/ai/flows/indexing-flow"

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
  FileText,
  Globe,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"

<<<<<<< HEAD
const generateSlug = (title: string) => {
  if (!title) return "";
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // remove invalid chars
    .trim()
    .replace(/\s+/g, "-") // collapse whitespace and replace by -
    .replace(/-+/g, "-"); // collapse dashes
};
=======
import { generateSlug } from "@/lib/slug"
>>>>>>> 814635aa7cf5838895836361524668522dc318ab

const jobFormSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1, "Slug is required."),
  title: z.string().min(5, { message: "Job title must be at least 5 characters." }),
  authority: z.string().min(3, { message: "Authority name is required." }),
  category: z.string({ required_error: "Please select a category." }),
  state: z.string().min(2, { message: "State is required." }),
  applicationMode: z.enum(["Online", "Offline"]).default("Online"),
  description: z.string().optional(),
  
  importantDates: z.array(z.object({
    title: z.string().min(1, "Date title is required"),
    date: z.string().min(1, "Date is required"),
  })),

  applicationFee: z.array(z.object({
    category: z.string().min(1, "Category is required"),
    fee: z.union([z.coerce.number(), z.literal('Free'), z.string()]),
  })).optional(),
  
  eligibility: z.object({
    minAge: z.coerce.number().optional(),
    maxAge: z.coerce.number().optional(),
    relaxation: z.string().optional(),
    qualification: z.string().min(1, "Qualification is required"),
    extra: z.string().optional(),
  }),
  
  vacancy: z.object({
    total: z.coerce.number().optional(),
    posts: z.array(z.object({
      name: z.string().min(1, "Post name is required."),
      count: z.coerce.number().min(1, "Total posts required."),
    })).optional(),
    categoryWise: z.array(z.object({
        category: z.string().min(1, "Category name is required."),
        count: z.coerce.number().min(1, "Count required."),
    })).optional(),
  }),

  documents: z.array(z.object({
    name: z.string().min(1, "Document name is required"),
    desc: z.string().optional(),
  })).optional(),

  whoCanApply: z.string().optional(),
  selectionProcess: z.array(z.string()).optional(),
  howToApply: z.array(z.string()).optional(),
  
  importantLinks: z.array(z.object({
      title: z.string().min(1, "Link title is required"),
      url: z.string().url({ message: "Please enter a valid URL." }),
  })),

  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(true),
  status: z.enum(["published", "draft", "archived"]).default("published"),
});

type JobFormValues = z.infer<typeof jobFormSchema>

const defaultValues: Partial<JobFormValues> = {
  slug: "",
  isNew: true,
  isFeatured: false,
  status: "published",
  applicationMode: "Online",
  importantDates: [
    { title: 'Application Start', date: '' },
    { title: 'Application End', date: '' }
  ],
  eligibility: { qualification: '' },
  vacancy: { posts: [{name: "", count: 0}] },
  applicationFee: [
      { category: 'General/OBC', fee: 0 },
      { category: 'SC/ST', fee: 0 },
      { category: 'Female', fee: 'Free' },
  ],
  documents: [{ name: 'Photo ID Proof', desc: 'Aadhar, PAN, Voter ID etc.'}, { name: 'Passport Size Photo', desc: ''}],
  importantLinks: [
      { title: 'Apply Online', url: '' },
      { title: 'Official Website', url: '' },
      { title: 'Download Notification', url: '' },
  ],
};

export function JobForm() {
  const { toast } = useToast()
  const db = useFirestore();

  const form = useForm<JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues,
    mode: "onChange",
  })

  const { fields: vacancyFields, append: appendVacancy, remove: removeVacancy } = useFieldArray({ name: "vacancy.posts", control: form.control });
  const { fields: categoryWiseFields, append: appendCategoryWise, remove: removeCategoryWise } = useFieldArray({ name: "vacancy.categoryWise", control: form.control });
  const { fields: linkFields, append: appendLink, remove: removeLink } = useFieldArray({ name: "importantLinks", control: form.control });
  const { fields: dateFields, append: appendDate, remove: removeDate } = useFieldArray({ name: "importantDates", control: form.control });
  const { fields: feeFields, append: appendFee, remove: removeFee } = useFieldArray({ name: "applicationFee", control: form.control });
  const { fields: docFields, append: appendDoc, remove: removeDoc } = useFieldArray({ name: "documents", control: form.control });

  const title = form.watch("title");

  React.useEffect(() => {
    if (!form.getValues("slug")) {
      const slug = generateSlug(title);
      form.setValue("slug", slug, { shouldValidate: true });
    }
  }, [title, form]);


  async function onSubmit(data: JobFormValues) {
    if (!db) {
      toast({ variant: 'destructive', title: 'Database connection failed', description: 'Please try again later.' });
      return;
    }
<<<<<<< HEAD
    const jobData = { ...data, status: 'published' as const, createdAt: serverTimestamp(), postedDate: serverTimestamp() };
    const jobRef = doc(db, "jobs", data.id);

    try {
        await setDoc(jobRef, jobData, { merge: true });
        toast({ title: "Job Published Successfully!", description: `"${data.title}" has been posted.` });
        
        toast({
            title: 'Submitting to Google...',
            description: `Sending job to Google for fast indexing.`,
        });

        const fullUrl = `https://www.truejobsindia.com/jobs/${data.id}`;
        const indexingResult = await notifyGoogleIndexing({
            url: fullUrl,
            type: 'URL_UPDATED',
        });

        if (indexingResult.success) {
            toast({
                title: 'Successfully Submitted to Google',
                description: 'The job posting should appear in search results shortly.',
            });
        } else {
             throw new Error(indexingResult.message);
        }
        
        form.reset();

    } catch (error: any) {
        console.error("Publishing or Indexing failed:", error);
        toast({
            variant: "destructive",
            title: 'An Error Occurred',
            description: error.message || 'Could not save the job or submit to Google. Check console for details.',
        });
    }
  }
  
  const handleSaveDraft = async () => {
    const data = form.getValues();
     if (!data.id || !data.title) {
      toast({ variant: 'destructive', title: 'Cannot Save Draft', description: 'Please provide at least a title for the draft.' });
      return;
    }
    if (!db) {
      toast({ variant: 'destructive', title: 'Database connection failed' });
      return;
    }
    const jobData = { ...data, status: 'draft' as const, createdAt: serverTimestamp(), postedDate: serverTimestamp() };
    const jobRef = doc(db, "jobs", data.id);
    try {
      await setDoc(jobRef, jobData, { merge: true });
      toast({ title: "Draft Saved!", description: `"${data.title}" has been saved.` });
    } catch(e: any) {
      console.error("Failed to save draft", e);
      toast({ variant: 'destructive', title: 'Error Saving Draft', description: e.message });
    }
=======
    const jobData = { ...data, createdAt: serverTimestamp(), postedDate: serverTimestamp() };
    const jobRef = data.id ? doc(db, "jobs", data.id) : doc(collection(db, "jobs"));
    setDocumentNonBlocking(jobRef, { ...jobData, id: jobRef.id }, { merge: true });
    toast({ title: "Job Published Successfully!", description: `"${data.title}" has been posted.` });
    form.reset();
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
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
          
          {/* --- Basic Info --- */}
          <AccordionItem value="basic-info">
            <Card>
              <AccordionTrigger className="p-6"><SectionHeader icon={Info} title="Basic Job Information" /></AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem className="md:col-span-2"><FormLabel>Job Title</FormLabel><FormControl><Input {...field} placeholder="e.g., SSC CGL Recruitment 2026" /></FormControl><FormMessage /></FormItem>
                  )} />
                   <FormField control={form.control} name="slug" render={({ field }) => (
                      <FormItem className="md:col-span-2"><FormLabel>Job Slug (URL)</FormLabel><FormControl><Input {...field} placeholder="auto-generated-from-title" /></FormControl><FormDescription>Unique slug for the job URL. Auto-generated from title.</FormDescription><FormMessage /></FormItem>
                    )} />
                  <FormField control={form.control} name="authority" render={({ field }) => (
                    <FormItem><FormLabel>Authority Name</FormLabel><FormControl><Input {...field} placeholder="e.g., Staff Selection Commission" /></FormControl><FormMessage /></FormItem>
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
                   <FormField control={form.control} name="state" render={({ field }) => (
                    <FormItem><FormLabel>Job State</FormLabel><FormControl><Input {...field} placeholder="e.g., All India, Bihar" /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField
                    control={form.control}
                    name="applicationMode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Application Mode</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select application mode" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Online">Online</SelectItem>
                            <SelectItem value="Offline">Offline</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem className="md:col-span-2"><FormLabel>Job Description</FormLabel><FormControl><Textarea {...field} placeholder="A brief summary of the job." /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              </AccordionContent>
            </Card>
          </AccordionItem>
          
          {/* --- Dates --- */}
          <AccordionItem value="dates">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Calendar} title="Important Dates" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0">
                  {dateFields.map((item, index) => (
                    <div key={item.id} className="flex items-end gap-2 mb-4">
                      <FormField control={form.control} name={`importantDates.${index}.title`} render={({ field }) => <FormItem className="flex-grow"><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                      <FormField control={form.control} name={`importantDates.${index}.date`} render={({ field }) => <FormItem className="flex-grow"><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl></FormItem>} />
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeDate(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                    </div>
                  ))}
                  <Button type="button" size="sm" variant="outline" onClick={() => appendDate({ title: "", date: "" })}><PlusCircle className="mr-2 h-4 w-4" /> Add Date</Button>
               </AccordionContent>
            </Card>
          </AccordionItem>

          {/* --- Fees & Age --- */}
          <AccordionItem value="fees-age">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={BadgeDollarSign} title="Application Fee" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0">
                    <FormLabel>Application Fee</FormLabel>
                    {feeFields.map((item, index) => (
                        <div key={item.id} className="flex items-end gap-2 mb-2">
                           <FormField control={form.control} name={`applicationFee.${index}.category`} render={({ field }) => <FormItem className="flex-grow"><FormLabel className="text-xs">Category</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                           <FormField control={form.control} name={`applicationFee.${index}.fee`} render={({ field }) => <FormItem className="w-32"><FormLabel className="text-xs">Fee (₹)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                           <Button type="button" variant="ghost" size="icon" onClick={() => removeFee(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                        </div>
                    ))}
                    <Button type="button" size="sm" variant="outline" onClick={() => appendFee({ category: "", fee: 0 })}><PlusCircle className="mr-2 h-4 w-4" /> Add Fee Category</Button>
               </AccordionContent>
            </Card>
          </AccordionItem>

          {/* --- Eligibility & Who can apply --- */}
          <AccordionItem value="eligibility">
            <Card>
                <AccordionTrigger className="p-6"><SectionHeader icon={GraduationCap} title="Eligibility" /></AccordionTrigger>
                <AccordionContent className="p-6 pt-0 space-y-6">
                    <FormField control={form.control} name="eligibility.qualification" render={({ field }) => (<FormItem><FormLabel>Educational Qualification</FormLabel><FormControl><Textarea {...field} placeholder="Describe required qualifications..." /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="eligibility.extra" render={({ field }) => (<FormItem><FormLabel>Extra Requirements</FormLabel><FormControl><Input {...field} placeholder="e.g. B.Ed required, Typing speed 30WPM" /></FormControl></FormItem>)} />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="eligibility.minAge" render={({ field }) => (<FormItem><FormLabel>Minimum Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="eligibility.maxAge" render={({ field }) => (<FormItem><FormLabel>Maximum Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="eligibility.relaxation" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Age Relaxation</FormLabel><FormControl><Textarea {...field} placeholder="e.g. 5 years for SC/ST, 3 years for OBC" /></FormControl></FormItem>)} />
                    </div>
                    <FormField control={form.control} name="whoCanApply" render={({ field }) => (<FormItem><FormLabel>Who Can Apply</FormLabel><FormControl><Input {...field} placeholder="e.g. All India candidates, Only male candidates" /></FormControl></FormItem>)} />
                </AccordionContent>
            </Card>
          </AccordionItem>

            {/* --- Vacancy Details --- */}
           <AccordionItem value="vacancy">
            <Card>
                <AccordionTrigger className="p-6"><SectionHeader icon={Users} title="Vacancy Details" /></AccordionTrigger>
                <AccordionContent className="p-6 pt-0 space-y-6">
                    <FormField control={form.control} name="vacancy.total" render={({ field }) => ( <FormItem><FormLabel>Total Vacancies</FormLabel><FormControl><Input type="number" {...field} placeholder="e.g., 1250" /></FormControl><FormMessage /></FormItem> )} />
                    <div>
                        <FormLabel>Post-wise Vacancy</FormLabel>
                        <Card className="mt-2"><CardContent className="p-4">
                            <Table><TableHeader><TableRow><TableHead>Post Name</TableHead><TableHead>Count</TableHead><TableHead></TableHead></TableRow></TableHeader>
                                <TableBody>
                                    {vacancyFields.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell><FormField control={form.control} name={`vacancy.posts.${index}.name`} render={({ field }) => <Input {...field} />} /></TableCell>
                                            <TableCell><FormField control={form.control} name={`vacancy.posts.${index}.count`} render={({ field }) => <Input type="number" {...field} />} /></TableCell>
                                            <TableCell><Button type="button" variant="ghost" size="icon" onClick={() => removeVacancy(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button></TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent></Card>
                        <Button type="button" size="sm" variant="outline" className="mt-2" onClick={() => appendVacancy({ name: "", count: 0 })}><PlusCircle className="mr-2 h-4 w-4" /> Add Post</Button>
                    </div>
                     <div>
                        <FormLabel>Category-wise Vacancy</FormLabel>
                        <Card className="mt-2"><CardContent className="p-4">
                            <Table><TableHeader><TableRow><TableHead>Category Name</TableHead><TableHead>Count</TableHead><TableHead></TableHead></TableRow></TableHeader>
                                <TableBody>
                                    {categoryWiseFields.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell><FormField control={form.control} name={`vacancy.categoryWise.${index}.category`} render={({ field }) => <Input {...field} />} /></TableCell>
                                            <TableCell><FormField control={form.control} name={`vacancy.categoryWise.${index}.count`} render={({ field }) => <Input type="number" {...field} />} /></TableCell>
                                            <TableCell><Button type="button" variant="ghost" size="icon" onClick={() => removeCategoryWise(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button></TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent></Card>
                        <Button type="button" size="sm" variant="outline" className="mt-2" onClick={() => appendCategoryWise({ category: "", count: 0 })}><PlusCircle className="mr-2 h-4 w-4" /> Add Category</Button>
                    </div>
                </AccordionContent>
            </Card>
          </AccordionItem>

           {/* --- Process, Apply, Documents --- */}
          <AccordionItem value="process">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={ClipboardList} title="Application Process" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 space-y-6">
                    <FormField control={form.control} name="selectionProcess" render={({ field }) => (<FormItem><FormLabel>Selection Process (One step per line)</FormLabel><FormControl><Textarea {...field} onChange={(e) => field.onChange(e.target.value.split('\n'))} placeholder="1. Tier 1 Exam&#10;2. Tier 2 Exam" /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="howToApply" render={({ field }) => (<FormItem><FormLabel>How to Apply (One step per line)</FormLabel><FormControl><Textarea {...field} onChange={(e) => field.onChange(e.target.value.split('\n'))} placeholder="1. Register online..."/></FormControl></FormItem>)} />
                    <div>
                        <FormLabel>Required Documents</FormLabel>
                         {docFields.map((item, index) => (
                            <div key={item.id} className="flex items-end gap-2 mb-2">
                               <FormField control={form.control} name={`documents.${index}.name`} render={({ field }) => <FormItem className="flex-grow"><FormLabel className="text-xs">Document Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                               <FormField control={form.control} name={`documents.${index}.desc`} render={({ field }) => <FormItem className="flex-grow"><FormLabel className="text-xs">Description</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                               <Button type="button" variant="ghost" size="icon" onClick={() => removeDoc(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                            </div>
                        ))}
                        <Button type="button" size="sm" variant="outline" onClick={() => appendDoc({ name: "" })}><PlusCircle className="mr-2 h-4 w-4" /> Add Document</Button>
                    </div>
               </AccordionContent>
            </Card>
          </AccordionItem>

          {/* --- Links --- */}
          <AccordionItem value="links">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Link2} title="Important Links" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0">
                  {linkFields.map((item, index) => (
                      <div key={item.id} className="flex items-end gap-2 mb-4">
                        <FormField control={form.control} name={`importantLinks.${index}.title`} render={({ field }) => <FormItem className="flex-grow"><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                        <FormField control={form.control} name={`importantLinks.${index}.url`} render={({ field }) => <FormItem className="flex-grow"><FormLabel>URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeLink(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                      </div>
                  ))}
                  <Button type="button" size="sm" variant="outline" onClick={() => appendLink({ title: "", url: "" })}><PlusCircle className="mr-2 h-4 w-4" /> Add Link</Button>
               </AccordionContent>
            </Card>
          </AccordionItem>

          {/* --- Display Settings --- */}
          <AccordionItem value="display-settings">
            <Card>
               <AccordionTrigger className="p-6"><SectionHeader icon={Settings} title="Display Settings" /></AccordionTrigger>
               <AccordionContent className="p-6 pt-0 space-y-4">
                  <FormField control={form.control} name="isFeatured" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none"><FormLabel>Mark as Featured Job</FormLabel><FormDescription>Featured jobs appear highlighted.</FormDescription></div>
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="isNew" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                        <div className="space-y-1 leading-none"><FormLabel>Show 'NEW' Badge</FormLabel><FormDescription>Display a 'NEW' badge on the job card.</FormDescription></div>
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <div className="space-y-1 leading-none">
                            <FormLabel>Job Status</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select a status" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="published">Published</SelectItem>
                                    <SelectItem value="draft">Draft</SelectItem>
                                    <SelectItem value="archived">Archived</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </FormItem>
                  )} />
               </AccordionContent>
            </Card>
          </AccordionItem>
        </Accordion>
        
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={handleSaveDraft}>Save Draft</Button>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">Publish Job</Button>
        </div>
      </form>
    </Form>
  )
}
