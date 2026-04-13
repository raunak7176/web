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
      answer: "No, True Jobs India is an independent informational portal. We are not affiliated with any government body, but we source all our information directly from official government websites to ensure accuracy."
    },
    {
      question: "Are the services on this portal free?",
      answer: "Yes, all information and services provided on True Jobs India, including job alerts, admit card downloads, and result checking, are 100% free for all students and job seekers."
    },
    {
      question: "How do you verify the information?",
      answer: "Our team cross-verifies every piece of information from official sources like government gazettes, departmental websites, and public notices before publishing it on our portal."
    },
    {
      question: "How do I apply for a job?",
      answer: "Each job posting has a 'Details' and 'Apply Now' button. These buttons will redirect you to the official government website where you can fill and submit your application form."
    },
    {
      question: "What should I do if a link is not working?",
      answer: "Official government websites sometimes face issues due to high traffic. We recommend trying again after a few minutes. If the problem persists, feel free to contact us so our team can investigate."
    },
    {
      question: "How can I get the fastest job alerts?",
      answer: "The best way to get instant notifications is by joining our official Telegram channel. We post all new job vacancies, results, and admit cards there as soon as they are announced."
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
