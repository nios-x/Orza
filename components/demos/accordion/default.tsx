import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/orza/ui/accordion"

const questions = [
  {
    value: "own",
    question: "Do I need to install a package?",
    answer: "No. The shadcn CLI copies each component into your project as a .tsx file. There is no runtime package to update.",
  },
  {
    value: "frameworks",
    question: "Which frameworks does orza work with?",
    answer: "Any React 19 project with Tailwind CSS v4 and a components.json: Next.js, Vite, React Router and Astro.",
  },
  {
    value: "motion",
    question: "What happens with reduced motion?",
    answer: "Every effect has a calmer version: transforms stop, and only short opacity fades remain.",
  },
]

export default function AccordionDefault() {
  return (
    <Accordion type="single" collapsible defaultValue="own" className="max-w-lg">
      {questions.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
