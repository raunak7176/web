"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "Is there any negative marking in the exam?",
    answer:
      "Yes, there is a negative marking of 0.25 marks for each wrong answer in the Computer Based Test (CBT). Please read the official notification for full details on the marking scheme.",
  },
  {
    question: "Can I edit my application form after submission?",
    answer:
      "Most examination boards do not allow editing the application form after final submission. However, some provide a correction window for a limited period. It is advised to check the official notification for details regarding the application correction process.",
  },
  {
    question: "What documents are required for the application?",
    answer:
      "Generally, you would need a scanned copy of your recent photograph, signature, educational certificates (10th, 12th, Graduation), and category certificate (if applicable). The exact specifications for documents are always mentioned in the official job notification.",
  },
  {
    question: "When will the admit card be released?",
    answer:
      "Admit cards are usually released 1-2 weeks before the scheduled exam date. You will be able to download it from the official website using your registration number and date of birth. Stay tuned to our 'Admit Cards' section for updates.",
  },
];


export function FaqCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <HelpCircle className="w-6 h-6 mr-3 text-primary" />
            Frequently Asked Questions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
