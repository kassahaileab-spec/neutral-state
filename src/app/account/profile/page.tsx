"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

const profileSchema = z.object({
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  birthday: z.string().optional(),
});

type ProfileValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "Alex",
      lastName: "Müller",
      email: "member@neutralstate.example.com",
      phone: "+41 79 000 00 00",
      birthday: "",
    },
  });

  function onSubmit() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 600);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Profile</h2>
        <p className="text-sm text-muted">Update your personal details and communication preferences.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 border border-border bg-card p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" error={errors.firstName?.message}>
            <Input {...register("firstName")} />
          </Field>
          <Field label="Last name" error={errors.lastName?.message}>
            <Input {...register("lastName")} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <Input type="email" {...register("email")} />
          </Field>
          <Field label="Phone">
            <Input {...register("phone")} />
          </Field>
          <Field label="Birthday" hint="For reward points on your birthday">
            <Input type="date" {...register("birthday")} />
          </Field>
        </div>

        {saved && (
          <p className="flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 size={15} /> Profile updated.
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-fit">
          {loading && <Loader2 size={15} className="animate-spin" />}
          Save changes
        </Button>
      </form>
    </div>
  );
}