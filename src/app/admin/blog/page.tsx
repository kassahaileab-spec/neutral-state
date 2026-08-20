"use client";

import { useState } from "react";
import { Plus, Pencil, Eye } from "lucide-react";
import { AdminPageHeader, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Input, Field, Textarea } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { journalPosts } from "@/lib/data";
import type { JournalPost } from "@/lib/types";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<JournalPost[]>(journalPosts);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: "Design", excerpt: "" });

  function addPost(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) return;
    setPosts((current) => [
      {
        id: `j-${Date.now()}`,
        slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: form.title,
        category: form.category,
        date: new Date().toISOString().slice(0, 10),
        read: "3 min",
        image: "",
        excerpt: form.excerpt || "Draft post — add an excerpt.",
        body: ["Draft body."],
      },
      ...current,
    ]);
    setForm({ title: "", category: "Design", excerpt: "" });
    setShowForm(false);
  }

  return (
    <div>
      <AdminPageHeader
        title="Journal"
        description={`${posts.length} published stories`}
        action={
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="flex items-center gap-2 bg-white px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            <Plus size={13} /> New story
          </button>
        }
      />

      {showForm && (
        <form onSubmit={addPost} className="mb-6 flex flex-col gap-4 border border-border bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title">
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </Field>
            <Field label="Category">
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="h-11 w-full border border-border bg-background px-4 text-sm focus:border-accent focus:outline-none"
              >
                {["Philosophy", "Design", "Materials", "Studio", "Drops", "News"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Excerpt">
            <Textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          </Field>
          <Button type="submit" className="w-fit">
            Create draft
          </Button>
        </form>
      )}

      <TableWrap>
        <thead>
          <tr>
            <Th>Title</Th>
            <Th>Category</Th>
            <Th>Date</Th>
            <Th>Read</Th>
            <Th>Status</Th>
            <Th></Th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="transition-colors hover:bg-white/[0.02]">
              <Td>
                <p className="font-medium">{post.title}</p>
                <p className="text-xs text-muted-foreground">{post.slug}</p>
              </Td>
              <Td className="text-muted">{post.category}</Td>
              <Td className="text-muted">{post.date}</Td>
              <Td>{post.read}</Td>
              <Td>
                <Badge variant={post.excerpt.startsWith("Draft") ? "default" : "success"}>
                  {post.excerpt.startsWith("Draft") ? "Draft" : "Published"}
                </Badge>
              </Td>
              <Td>
                <div className="flex gap-1">
                  <button type="button" aria-label="Edit" className="grid h-8 w-8 place-items-center text-muted hover:text-accent">
                    <Pencil size={14} />
                  </button>
                  <a href={`/journal/${post.slug}`} aria-label="View" className="grid h-8 w-8 place-items-center text-muted hover:text-accent">
                    <Eye size={14} />
                  </a>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}