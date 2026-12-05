"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Info, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/primitives";
import { PROGRAMS_LIST } from "@/data/departments";

const formSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .regex(/^[0-9+\-\s]{10,15}$/, "Please enter a valid 10-digit phone number."),
  program: z.string().min(1, "Please select a program or inquiry topic."),
  qualification: z.string().optional(),
  message: z.string().min(8, "Please enter a short message (at least 8 characters)."),
});

type FormValues = z.infer<typeof formSchema>;

interface EnquiryFormProps {
  mode: "admissions" | "contact";
}

export function EnquiryForm({ mode }: EnquiryFormProps) {
  const [submittedData, setSubmittedData] = React.useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      program: mode === "contact" ? "General / Administrative Enquiry" : "",
      qualification: "",
      message: "",
    },
  });

  function onSubmit(values: FormValues) {
    setSubmittedData(values);
    reset();
  }

  return (
    <div className="rounded-lg border border-[var(--arta-border)] bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <h3 className="font-serif text-xl font-bold text-[var(--arta-charcoal)]">
          {mode === "admissions" ? "Admissions Enquiry Form" : "Send a Message to ARTA"}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[var(--arta-slate)]">
          {mode === "admissions"
            ? "Request program eligibility details, Category-A/B seat availability, or campus visit scheduling."
            : "Reach the Administrative Office, Principal's Desk, or Examination Cell."}
        </p>
      </div>

      {submittedData && (
        <div
          role="status"
          className="mb-6 rounded-md border border-emerald-300 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-950"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">
                Demo Enquiry Validated for {submittedData.fullName}
              </p>
              <p className="text-emerald-900">
                Selected Interest: <strong>{submittedData.program}</strong>
              </p>
              <p className="text-xs text-emerald-800 pt-1">
                Note: This interactive website demo validates inputs on the client side and does not transmit data to the college server. For live admissions, please call{" "}
                <strong>+91 63046 94075</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${mode}-fullName`}
              className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
            >
              Full Name <span className="text-[var(--arta-maroon)]">*</span>
            </label>
            <Input
              id={`${mode}-fullName`}
              placeholder="Enter student or parent name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[var(--arta-maroon)]">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${mode}-phone`}
              className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
            >
              Contact Number <span className="text-[var(--arta-maroon)]">*</span>
            </label>
            <Input
              id={`${mode}-phone`}
              type="tel"
              placeholder="+91 98765 43210"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-[var(--arta-maroon)]">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${mode}-email`}
              className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
            >
              Email Address <span className="text-[var(--arta-maroon)]">*</span>
            </label>
            <Input
              id={`${mode}-email`}
              type="email"
              placeholder="student@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[var(--arta-maroon)]">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${mode}-program`}
              className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
            >
              {mode === "admissions" ? "Program Interested" : "Enquiry Department"}{" "}
              <span className="text-[var(--arta-maroon)]">*</span>
            </label>
            <Select id={`${mode}-program`} {...register("program")}>
              <option value="">Select an option</option>
              {mode === "contact" && (
                <>
                  <option value="General / Administrative Enquiry">General / Administrative Office</option>
                  <option value="Principal's Desk">Principal&apos;s Desk</option>
                  <option value="Examination Cell">Examination Cell &amp; PC/CMM</option>
                  <option value="Training & Placements">Training &amp; Placement Cell</option>
                </>
              )}
              {PROGRAMS_LIST.map((course) => (
                <option key={course.name} value={course.name}>
                  {course.name}
                </option>
              ))}
            </Select>
            {errors.program && (
              <p className="mt-1 text-xs text-[var(--arta-maroon)]">{errors.program.message}</p>
            )}
          </div>
        </div>

        {mode === "admissions" && (
          <div>
            <label
              htmlFor={`${mode}-qualification`}
              className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
            >
              Qualification / Entrance Exam Rank (Optional)
            </label>
            <Input
              id={`${mode}-qualification`}
              placeholder="e.g., Intermediate MPC / AP EAPCET / Diploma / AP ICET"
              {...register("qualification")}
            />
          </div>
        )}

        <div>
          <label
            htmlFor={`${mode}-message`}
            className="block text-xs font-semibold text-[var(--arta-charcoal)] mb-1.5"
          >
            Message <span className="text-[var(--arta-maroon)]">*</span>
          </label>
          <Textarea
            id={`${mode}-message`}
            placeholder="Share your questions regarding courses, hostel, transport, or admissions..."
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[var(--arta-maroon)]">{errors.message.message}</p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--arta-muted)]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[var(--arta-maroon)]" />
            Demo mode: validated locally without backend submission.
          </p>
          <Button type="submit" disabled={isSubmitting} size="md">
            <Send className="h-4 w-4" />
            {mode === "admissions" ? "Submit Demo Enquiry" : "Send Demo Message"}
          </Button>
        </div>
      </form>
    </div>
  );
}
