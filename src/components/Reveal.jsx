import useFadeIn from "./useFadeIn";

/**
 * Wraps a section or block so it enters intentionally when scrolled into view.
 * - `variant="fade"` (default): gentle opacity settle with no heavy slide.
 * - `variant="lift"`: quiet upward settle for primary content groups.
 * - `variant="axis"`: subtle horizontal settle for timeline/list rails.
 */
export default function Reveal({
  as: Tag = "div",
  variant = "fade",
  delay,
  children,
  className = "",
  ...rest
}) {
  const ref = useFadeIn();
  const style = delay
    ? { ...(rest.style || {}), "--reveal-delay": `${delay}ms` }
    : rest.style;
  const variantClass = variant === "fade" ? "" : `reveal-${variant}`;
  return (
    <Tag
      ref={ref}
      className={`fade-in ${variantClass} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
