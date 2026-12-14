import * as React from "react";
import type { MDXContent } from "@content-collections/mdx/react";
import { cn } from "@/lib/utils";

type MDXComponentsMap = NonNullable<React.ComponentProps<typeof MDXContent>["components"]>;

export const mdxComponents: MDXComponentsMap = {
  h2: ({ className, children, ...props }) => (
    <h2
      className={cn(
        "mt-10 mb-3 scroll-mt-16 border-b border-[var(--border-subtle)] pb-2 text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] [&_a]:no-underline [&_a]:hover:text-[var(--accent)]",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ className, children, ...props }) => (
    <h3
      className={cn(
        "mt-7 mb-2 scroll-mt-16 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)] [&_a]:no-underline [&_a]:hover:text-[var(--accent)]",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ className, children, ...props }) => (
    <p
      className={cn(
        "my-3.5 max-w-[68ch] text-[15px] leading-[1.65] text-[var(--text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ className, children, ...props }) => (
    <ul
      className={cn(
        "my-4 max-w-[68ch] list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-[var(--text-secondary)] [&_strong]:font-semibold [&_strong]:text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ className, children, ...props }) => (
    <ol
      className={cn(
        "my-4 max-w-[68ch] list-decimal space-y-2 pl-5 text-[15px] leading-[1.6] text-[var(--text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ className, children, ...props }) => (
    <li className={cn("pl-1", className)} {...props}>
      {children}
    </li>
  ),
  blockquote: ({ className, children, ...props }) => (
    <blockquote
      className={cn(
        "my-5 rounded-r-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm leading-relaxed text-[var(--text-secondary)] [&>p]:my-0 [&_strong]:text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </blockquote>
  ),
  pre: ({ className, children, ...props }) => (
    <pre
      className={cn(
        "my-5 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-[13px] leading-relaxed",
        className
      )}
      {...props}
    >
      {children}
    </pre>
  ),
  code: ({ className, children, ...props }) => {
    const isCodeBlock = typeof className === "string" && className.includes("language-");
    if (isCodeBlock || "data-theme" in props) {
      return (
        <code className={cn("font-mono text-[13px]", className)} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className={cn(
          "rounded border border-[var(--border-subtle)] bg-[var(--bg-hover)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--text-primary)]",
          className
        )}
        {...props}
      >
        {children}
      </code>
    );
  },
  a: ({ className, children, href, ...props }) => {
    const isExternal = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={cn(
          "font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]",
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  },
  table: ({ className, children, ...props }) => (
    <div className="my-5 overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
      <table className={cn("w-full border-collapse text-left text-xs", className)} {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ className, children, ...props }) => (
    <th
      className={cn(
        "border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono font-medium text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ className, children, ...props }) => (
    <td
      className={cn(
        "border-b border-[var(--border-subtle)] px-3 py-2 text-[var(--text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </td>
  ),
};
