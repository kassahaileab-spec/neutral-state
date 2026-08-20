"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Select, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { COUNTRIES } from "@/lib/constants";
import type { Address } from "@/lib/types";

const initialAddresses: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    firstName: "Alex",
    lastName: "Müller",
    line1: "Limmatstrasse 21",
    city: "Zürich",
    postcode: "8005",
    country: "Switzerland",
    phone: "+41 79 000 00 00",
    default: true,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<Address, "id">>({
    label: "New",
    firstName: "",
    lastName: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    country: "Switzerland",
    phone: "",
    default: false,
  });

  function saveAddress(e: React.FormEvent) {
    e.preventDefault();
    setAddresses((current) => [
      ...current,
      { ...form, id: `addr-${Date.now()}` },
    ]);
    setShowForm(false);
    setForm({
      label: "New",
      firstName: "",
      lastName: "",
      line1: "",
      line2: "",
      city: "",
      postcode: "",
      country: "Switzerland",
      phone: "",
      default: false,
    });
  }

  function removeAddress(id: string) {
    setAddresses((current) => current.filter((a) => a.id !== id));
  }

  function setDefault(id: string) {
    setAddresses((current) =>
      current.map((a) => ({ ...a, default: a.id === id }))
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Addresses</h2>
          <p className="text-sm text-muted">Save shipping addresses for faster checkout.</p>
        </div>
        <Button size="sm" onClick={() => setShowForm((s) => !s)}>
          <Plus size={14} /> Add address
        </Button>
      </div>

      {showForm && (
        <form onSubmit={saveAddress} className="border border-border bg-card p-6">
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            New address
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name">
              <Input
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                required
              />
            </Field>
            <Field label="Last name">
              <Input
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                required
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Address">
                <Input
                  value={form.line1}
                  onChange={(e) => setForm({ ...form, line1: e.target.value })}
                  required
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Apartment (optional)">
                <Input value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
              </Field>
            </div>
            <Field label="City">
              <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            </Field>
            <Field label="Postcode">
              <Input value={form.postcode} onChange={(e) => setForm({ ...form, postcode: e.target.value })} required />
            </Field>
            <Field label="Country">
              <Select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                {COUNTRIES.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </Select>
            </Field>
            <Field label="Phone">
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Field>
          </div>
          <Button type="submit" className="mt-5">
            Save address
          </Button>
        </form>
      )}

      {addresses.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted">No saved addresses yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <div key={address.id} className="border border-border bg-card p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-[0.2em]">
                  {address.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeAddress(address.id)}
                  aria-label="Delete address"
                  className="text-muted-foreground hover:text-red-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <p className="text-sm text-muted">
                {address.firstName} {address.lastName}
                <br />
                {address.line1}
                {address.line2 ? <>, {address.line2}</> : null}
                <br />
                {address.city} {address.postcode}
                <br />
                {address.country}
                {address.phone ? <>, {address.phone}</> : null}
              </p>
              <button
                type="button"
                onClick={() => setDefault(address.id)}
                className="mt-3 text-xs text-accent hover:underline"
              >
                {address.default ? "Default shipping address" : "Set as default"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}