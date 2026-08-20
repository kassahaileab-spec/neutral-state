import Link from "next/link";
import { InstagramIcon } from "@/components/ui/social-icons";
import { NsImage } from "@/components/ui/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { INSTAGRAM_FEED } from "@/lib/constants";

export function InstagramGallery() {
  return (
    <section className="container-ns py-20 lg:py-28">
      <div className="mb-10 flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow="@neutralstate"
          title="From the Field"
          description="Field notes, drop previews and the Alpine way of life — as shared by the community."
        />
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="hidden shrink-0 items-center gap-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent hover:underline underline-offset-4 sm:flex"
        >
          <InstagramIcon size={15} /> Follow us
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {INSTAGRAM_FEED.map((post, i) => (
          <Link
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden"
          >
            <NsImage
              src=""
              ratio="aspect-square"
              placeholderLabel={post.caption}
              className="transition-transform duration-700 group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 flex items-end bg-black/60 p-3 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
              <div>
                <p className="mb-0.5 flex items-center gap-1.5 text-[0.65rem] font-semibold text-white">
                  <InstagramIcon size={11} /> {post.user}
                </p>
                <p className="line-clamp-2 text-xs text-white/70">{post.caption}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}