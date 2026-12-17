"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage } from "@/lib/language-context"
import { SectionHeading } from "./motion/section-heading"
import { Reveal } from "./motion/reveal"

export function FaqSectionClient() {
  const { t } = useLanguage()

  const faqs = [
    { questionKey: "checkInQuestion", answerKey: "checkInAnswer" },
    { questionKey: "accessDetailsQuestion", answerKey: "accessDetailsAnswer" },
    { questionKey: "eventInquiryQuestion", answerKey: "eventInquiryAnswer" },
    { questionKey: "cancellationQuestion", answerKey: "cancellationAnswer" },
    { questionKey: "parkingQuestion", answerKey: "parkingAnswer" },
    { questionKey: "rulesQuestion", answerKey: "rulesAnswer" },
  ]

  return (
    <section id="faq" className="py-24 sm:py-36 bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow={t("faqEyebrow")} title={t("faqTitle")} />
          </div>
        </div>

        <Accordion type="single" collapsible className="lg:col-span-8 space-y-3">
          {faqs.map((faq, index) => (
            <Reveal key={index} delay={index * 60}>
              <AccordionItem
                value={`item-${index}`}
                className="rounded-2xl border-0 bg-secondary/60 px-6 transition-colors data-[state=open]:bg-secondary"
              >
                <AccordionTrigger className="py-6 text-left font-serif text-xl sm:text-2xl font-light hover:no-underline">
                  <span className="flex gap-4">
                    <span className="mt-1.5 font-sans text-xs text-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    {t(faq.questionKey as any)}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-9 pb-6 text-base text-muted-foreground leading-relaxed">
                  {t(faq.answerKey as any)}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
