import Link from "next/link";
import type { MDXComponents } from "mdx/types";

function createHeading(level: "h2" | "h3" | "h4") {
  return function Heading({ children }: { children?: React.ReactNode }) {
    const text = typeof children === "string" ? children : String(children);
    const id = text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    const Tag = level;

    return (
      <Tag id={id}>
        {children}
      </Tag>
    );
  };
}

export const mdxComponents: MDXComponents = {
  h2: createHeading("h2"),
  h3: createHeading("h3"),
  h4: createHeading("h4"),
  a: (props) => (
    <Link href={props.href || "#"}>
      {props.children}
    </Link>
  ),
  blockquote: (props) => (
    <blockquote>
      {props.children}
    </blockquote>
  ),
  ul: (props) => <ul>{props.children}</ul>,
  ol: (props) => <ol>{props.children}</ol>,
  li: (props) => <li>{props.children}</li>,
  table: (props) => (
    <div className="review-table not-prose my-6 w-full overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-sm">{props.children}</table>
    </div>
  ),
  p: (props) => <p>{props.children}</p>,
  img: ({ src, alt, ...rest }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt || ""} loading="lazy" {...rest} />
  ),
  strong: (props) => <strong>{props.children}</strong>,
  em: (props) => <em>{props.children}</em>,
};
