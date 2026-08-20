"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Field } from "@/components/ui/field";
import { getReviewsForProduct } from "@/lib/data";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ReviewItem {
  user: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  text: string;
}

export function Reviews({ product }: { product: Product }) {
  const [reviews, setReviews] = useState<ReviewItem[]>(getReviewsForProduct(product.id));
  const [form, setForm] = useState({ name: "", city: "", rating: 5, title: "", text: "" });
  const [submitted, setSubmitted] = useState(false);

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : product.rating;

  function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.text || !form.title) return;
    setReviews((current) => [
      {
        user: form.name,
        city: form.city || "Verified Buyer",
        rating: form.rating,
        date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
        title: form.title,
        text: form.text,
      },
      ...current,
    ]);
    setForm({ name: "", city: "", rating: 5, title: "", text: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="reviews" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide">Reviews</h2>
          <div className="mt-2 flex items-center gap-3">
            <Rating value={average} size={16} />
            <span className="text-sm text-muted">
              {average.toFixed(1)} · {reviews.length} reviews
            </span>
          </div>
        </div>
      </div>

      {reviews.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">
          No reviews yet — be the first to share your experience.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map((review, i) => (
            <article key={i} className="border border-border bg-card p-5">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{review.user}</p>
                  <p className="text-xs text-muted-foreground">
                    {review.city} · {review.date}
                  </p>
                </div>
                <Rating value={review.rating} size={12} />
              </div>
              <h3 className="mb-1 font-display text-sm font-semibold">{review.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{review.text}</p>
            </article>
          ))}
        </div>
      )}

      <form onSubmit={submitReview} className="mt-10 border border-border bg-card p-6">
        <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wide">
          Write a review
        </h3>
        {submitted && (
          <p className="mb-4 border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
            Thank you — your review has been submitted.
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" htmlFor="review-name">
            <Input
              id="review-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              required
            />
          </Field>
          <Field label="City" htmlFor="review-city">
            <Input
              id="review-city"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Your city"
            />
          </Field>
        </div>

        <div className="mt-4">
          <span className="mb-2 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
            Rating
          </span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`${star} star${star > 1 ? "s" : ""}`}
                onClick={() => setForm({ ...form, rating: star })}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={24}
                  className={cn(
                    star <= form.rating ? "fill-accent text-accent" : "fill-transparent text-border"
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <Field label="Title" htmlFor="review-title">
            <Input
              id="review-title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Summary of your review"
              required
            />
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Review" htmlFor="review-text">
            <Textarea
              id="review-text"
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              placeholder="Share your experience with this piece…"
              required
            />
          </Field>
        </div>

        <Button type="submit" className="mt-5">
          Submit review
        </Button>
      </form>
    </section>
  );
}