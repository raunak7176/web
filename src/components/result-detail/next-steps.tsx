'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import type { JobResult } from "@/lib/types";

interface NextStepsProps {
    result: JobResult;
}

const defaultSteps = [
    { title: "Physical Test", description: "Selected candidates will be called for Physical Efficiency Test (PET) and Physical Standard Test (PST)." },
    { title: "Document Verification", description: "Candidates who clear the physical tests will undergo document verification." },
    { title: "Medical Examination", description: "Final step is the Detailed Medical Examination (DME) to ensure fitness." },
];

export function NextSteps({ result }: NextStepsProps) {
    const steps = result.nextSteps && result.nextSteps.length > 0 ? result.nextSteps : defaultSteps;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Next Steps After Result</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative space-y-8 pl-6">
                    <div className="absolute left-[34px] top-2 h-full w-0.5 bg-slate-200" aria-hidden="true"></div>
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex items-start gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 border-4 border-slate-50 shrink-0">
                                <CheckCircle className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">{step.title}</h3>
                                <p className="text-sm text-slate-500">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
