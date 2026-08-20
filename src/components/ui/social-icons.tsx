import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function setSize({ size, width, height, ...rest }: IconProps & { width?: number | string; height?: number | string }) {
  return {
    width: width ?? size ?? 24,
    height: height ?? size ?? 24,
    ...rest,
  };
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...setSize(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...setSize(props)}>
      <path d="M2.5 12c0-3.5.6-5.2 1.9-5.9C5.7 5.4 8.7 5.2 12 5.2s6.3.2 7.6.9c1.3.7 1.9 2.4 1.9 5.9s-.6 5.2-1.9 5.9c-1.3.7-4.3.9-7.6.9s-6.3-.2-7.6-.9C3.1 17.2 2.5 15.5 2.5 12z" />
      <path d="M10 9.6l4.4 2.4L10 14.4V9.6z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...setSize(props)}>
      <path d="M17.7 3H21l-7.3 8.3L22.3 21h-6.7l-5.2-6.4L4.4 21H1l7.8-8.9L1.7 3h6.9l4.7 5.8L17.7 3zm-1.2 16h1.8L7.3 4.8H5.4L16.5 19z" />
    </svg>
  );
}

export function TiktokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...setSize(props)}>
      <path d="M16.6 3c.4 2.2 1.8 3.7 4.4 3.9v3.2c-1.6 0-3-.5-4.4-1.4v6.6c0 4.2-3.4 6.6-6.8 5.7-3-.8-4.7-4-3.7-6.9.8-2.3 3.2-3.8 5.7-3.5v3.4c-.6-.1-1.3 0-1.8.3-1 .5-1.5 1.6-1.2 2.7.3 1.1 1.5 1.9 2.7 1.6 1.1-.2 1.9-1.1 1.9-2.3V3h3.2z" />
    </svg>
  );
}