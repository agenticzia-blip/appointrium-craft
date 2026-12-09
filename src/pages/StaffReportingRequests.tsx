import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, ClipboardList, Clock3, CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

const requestTypes = [
  { value: "missed_meeting", label: "Missed meeting" },
  { value: "unfinished_task", label: "Task not completed" },
  { value: "leave_request", label: "Leave request" },
  { value: "other", label: "Other" },
] as const;

const requestSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  number: z.string().trim().min(5, "Enter a valid phone number.").max(30),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  request_type: z.enum(["missed_meeting", "unfinished_task", "leave_request", "other"]),
  task_reference: z.string().trim().max(200).default(""),
  reason: z.string().trim().min(1, "Add a short reason.").max(2000),
});

type RequestForm = z.infer<typeof requestSchema>;

const emptyForm: RequestForm = {
  name: "",
  number: "",
  email: "",
  request_type: "unfinished_task",
  task_reference: "",
  reason: "",
};

const StaffReportingRequests = () => {
  const [form, setForm] = useState<RequestForm>(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof RequestForm>(key: K, value: RequestForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = requestSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message ?? "Check the details and try again.");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.from("staff_requests").insert(parsed.data);
    setIsSubmitting(false);

    if (error) {
      toast.error("Your request could not be sent. Please try again.");
      return;
    }

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="section-padding pt-32 pb-20 min-h-screen">
      <div className="container-narrow max-w-5xl">
        <ScrollReveal>
          <div className="max-w-3xl mb-12">
            <p className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <ClipboardList className="w-4 h-4" strokeWidth={1.5} /> Staff support
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl leading-[1.2] mb-5">
              Staff Reporting <span className="serif-italic text-gradient">& Requests</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Report a missed meeting, an unfinished task, or request leave. Include the task or meeting name so the team can follow up.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] gap-10 items-start">
          <ScrollReveal delay={80}>
            {submitted ? (
              <div className="glass-strong border border-border rounded-lg p-8 md:p-10">
                <CheckCircle2 className="w-10 h-10 mb-5 opacity-70" strokeWidth={1.5} />
                <h2 className="font-display font-bold text-2xl mb-3">Request received</h2>
                <p className="text-muted-foreground mb-7">Your report has been saved for the team to review.</p>
                <Button variant="hero-outline" onClick={() => { setForm(emptyForm); setSubmitted(false); }}>
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="glass-strong border border-border rounded-lg p-6 md:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="staff-name">Name</Label>
                    <Input id="staff-name" autoComplete="name" maxLength={120} value={form.name} onChange={(event) => update("name", event.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="staff-number">Number</Label>
                    <Input id="staff-number" autoComplete="tel" inputMode="tel" maxLength={30} value={form.number} onChange={(event) => update("number", event.target.value)} required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="staff-email">Email</Label>
                  <Input id="staff-email" type="email" autoComplete="email" maxLength={255} value={form.email} onChange={(event) => update("email", event.target.value)} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="staff-request-type">Request type</Label>
                  <Select value={form.request_type} onValueChange={(value) => update("request_type", value as RequestForm["request_type"])}>
                    <SelectTrigger id="staff-request-type"><SelectValue placeholder="Choose a request type" /></SelectTrigger>
                    <SelectContent>
                      {requestTypes.map((type) => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="staff-task">Task or meeting</Label>
                  <Input id="staff-task" maxLength={200} placeholder="Enter the task or meeting name" value={form.task_reference} onChange={(event) => update("task_reference", event.target.value)} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="staff-reason">Reason</Label>
                  <Textarea id="staff-reason" maxLength={2000} rows={5} placeholder="Add details for the team" value={form.reason} onChange={(event) => update("reason", event.target.value)} required />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Submit request"}
                </Button>
              </form>
            )}
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <aside className="border-l border-border pl-6 space-y-7">
              <div>
                <CalendarX2 className="w-5 h-5 mb-3 opacity-60" strokeWidth={1.5} />
                <h2 className="font-display font-semibold mb-1">Missed meeting</h2>
                <p className="text-sm text-muted-foreground">Name the meeting and explain what happened.</p>
              </div>
              <div>
                <ClipboardList className="w-5 h-5 mb-3 opacity-60" strokeWidth={1.5} />
                <h2 className="font-display font-semibold mb-1">Unfinished task</h2>
                <p className="text-sm text-muted-foreground">Identify the task and share its current status.</p>
              </div>
              <div>
                <Clock3 className="w-5 h-5 mb-3 opacity-60" strokeWidth={1.5} />
                <h2 className="font-display font-semibold mb-1">Leave request</h2>
                <p className="text-sm text-muted-foreground">Include the dates and any relevant details in your reason.</p>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default StaffReportingRequests;