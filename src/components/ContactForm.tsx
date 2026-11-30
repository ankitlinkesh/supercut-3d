import { motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLeadCapture } from "@/hooks/use-lead-capture";

const formSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  company: z.string().trim().min(2, "Company is required").max(160),
  email: z.string().trim().email("Invalid email address").max(254),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  consent: z.boolean().refine((value) => value, "Please agree to be contacted about your enquiry."),
  website: z.string().max(200),
});

export function ContactForm() {
  const { toast } = useToast();
  const lead = useLeadCapture("homepage");
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      projectType: "",
      budget: "",
      timeline: "",
      consent: false,
      website: "",
    }
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (await lead.submit(values)) {
      toast({
        title: "Enquiry Saved",
        description: "Your project enquiry has been saved for the Supercut Studios team.",
      });
    }
  }

  return (
    <section id="contact" className="py-24 md:py-36 bg-background border-t border-foreground relative">
      <div className="absolute inset-0 " />
      
      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-[clamp(2.6rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.045em] mb-4">
                Get a Free Video Concept in <span className="text-primary">24 Hours</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                No commitment. Just high-quality creative tailored to your brand's growth goals.
              </p>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold">What happens next?</h3>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-bold">Discovery</h4>
                    <p className="text-muted-foreground text-sm">We review your submission and brand.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-bold">Ideation</h4>
                    <p className="text-muted-foreground text-sm">Our creative team develops a custom concept.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h4 className="font-bold">Pitch</h4>
                    <p className="text-muted-foreground text-sm">We present the idea along with a budget estimate.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-muted/60 border border-border p-8 rounded-none shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Start Your Project</h3>
            {lead.receipt ? (
              <div role="status" className="space-y-4 rounded-none border border-primary/30 bg-primary/10 p-6">
                <h4 className="text-xl font-bold text-primary">Thank you—your enquiry is saved.</h4>
                <p>The team can review your project details and follow up using the contact information you provided.</p>
                <p className="break-all text-sm text-muted-foreground">Reference: {lead.receipt.id}</p>
              </div>
            ) : <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <fieldset disabled={lead.isSubmitting} className="space-y-4">
                <div className="absolute -left-[10000px] top-0" aria-hidden="true">
                  <label htmlFor="home-website">Website</label>
                  <input id="home-website" tabIndex={-1} autoComplete="off" {...form.register("website")} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Priya Raman" {...field} className="bg-background border-border" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Halden Freight" {...field} className="bg-background border-border" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Work Email</FormLabel>
                      <FormControl>
                        <Input placeholder="priya@company.com" {...field} className="bg-background border-border" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-border">
                            <SelectValue placeholder="Select a project type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="brand-film">Brand Film</SelectItem>
                          <SelectItem value="performance-ads">Performance Ads</SelectItem>
                          <SelectItem value="social-content">Social Content Engine</SelectItem>
                          <SelectItem value="explainer">Explainer Video</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Budget Range</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-border">
                              <SelectValue placeholder="Select range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="5k-10k">$5k - $10k</SelectItem>
                            <SelectItem value="10k-25k">$10k - $25k</SelectItem>
                            <SelectItem value="25k-50k">$25k - $50k</SelectItem>
                            <SelectItem value="50k+">$50k+</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="timeline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Timeline</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-border">
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="asap">ASAP (Urgent)</SelectItem>
                            <SelectItem value="1-month">Within 1 Month</SelectItem>
                            <SelectItem value="2-3-months">2-3 Months</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField control={form.control} name="consent" render={({ field }) => (
                  <FormItem>
                    <div className="flex items-start gap-3">
                      <FormControl>
                        <input type="checkbox" checked={field.value} onChange={(event) => field.onChange(event.target.checked)} className="mt-1 h-4 w-4 accent-primary" />
                      </FormControl>
                      <FormLabel className="text-sm leading-relaxed">I agree that Supercut Studios may contact me about this enquiry.</FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />
                <p className="text-xs text-muted-foreground">Your contact details, project brief and campaign source are stored to respond to your enquiry. Please do not include sensitive information.</p>
                {lead.errorMessage && <p role="alert" className="text-sm text-destructive">{lead.errorMessage}</p>}
                <Button type="submit" disabled={lead.isSubmitting} className="w-full h-14 text-lg font-bold mt-4">
                  {lead.isSubmitting ? "Saving Enquiry…" : "Get Free Concept"}
                </Button>
                </fieldset>
              </form>
            </Form>}
          </div>
        </div>
      </div>
    </section>
  );
}
