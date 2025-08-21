
import { FaqAccordion } from "@/components/faq-accordion";
import { HelpCircle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card } from "@/components/ui/card";

const faqItems = [
    {
      question: "How do I purchase a course?",
      answer: "Simply navigate to the course you're interested in on the home page and click the 'Buy Now' button. This will send a purchase request to our administrators."
    },
    {
      question: "Why is my course 'pending'?",
      answer: "After you purchase a course, your request needs to be approved by an administrator. This is usually done within 24 hours. Once approved, you will get full access to the course content."
    },
    {
      question: "Where can I find my purchased courses?",
      answer: "You can find all your courses, both pending and approved, on the 'My Courses' page. You can access it from the main navigation bar."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee on all our courses. If you're not satisfied, please contact us through the form below, and we'll process your refund."
    }
  ];
  

export default function HelpPage() {
  const whatsappUrl = `https://wa.me/923451811267?text=${encodeURIComponent("Hello! I have a question about Skills Point.")}`;

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      <div className="text-center">
        <div className="inline-block bg-primary/20 p-4 rounded-full">
            <HelpCircle className="h-10 w-10 text-primary" />
        </div>
        <h1 className="mt-4 text-4xl font-bold font-headline">Help Center</h1>
        <p className="mt-2 text-lg text-muted-foreground">Find answers to your questions and get in touch with our support team.</p>
      </div>

      <section>
        <h2 className="text-2xl font-bold font-headline mb-6 text-center">Frequently Asked Questions</h2>
        <FaqAccordion items={faqItems} />
      </section>

      <section className="border-t pt-12">
        <div className="text-center">
            <div className="inline-block bg-primary/20 p-4 rounded-full">
                <MessageSquare className="h-10 w-10 text-primary" />
            </div>
            <h2 className="mt-4 text-2xl font-bold font-headline">Contact Us</h2>
            <p className="mt-2 text-muted-foreground">Still have questions? Click the button below to send us a message on WhatsApp.</p>
        </div>
        <Card className="mt-8">
            <div className="p-6 flex justify-center">
              <Button asChild size="lg">
                  <Link href={whatsappUrl} target="_blank">
                      Contact us on WhatsApp
                  </Link>
              </Button>
            </div>
        </Card>
      </section>
    </div>
  );
}
