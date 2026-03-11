'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const faqs = [
    {
      question: "Is True Jobs India a government website?",
      answer: "No, True Jobs India is an independent informational portal. We are not affiliated with any government body. We provide timely updates on jobs, results, and admit cards sourced from official websites."
    },
    {
      question: "Are the job listings on this portal free?",
      answer: "Yes, all information and services provided on True Jobs India are 100% free for all students and job seekers. We do not charge any fees."
    },
    {
      question: "How do I apply for a job?",
      answer: "Each job posting on our portal has a 'Details' and 'Apply Now' button. These buttons will redirect you to the official government website where you can complete the application process."
    },
    {
      question: "How can I get the latest job alerts?",
      answer: "You can subscribe to our free email newsletter or join our Telegram channel for instant notifications about the latest government job vacancies."
    },
]


export function FaqSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Find answers to common questions about our job portal.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-3xl">
           <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="mt-12 text-center">
            <Button variant="outline" asChild size="lg">
                <Link href="/help">
                    View All FAQs
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  )
}
