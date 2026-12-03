/** Decorative L-shaped corner brackets for framed media. Always aria-hidden by the parent. */
export function ViewfinderCorners({ className = "" }: { className?: string }) {
  return (
    <span className={["viewfinder", className].filter(Boolean).join(" ")} aria-hidden="true">
      <span className="viewfinder-corner viewfinder-tl" />
      <span className="viewfinder-corner viewfinder-tr" />
      <span className="viewfinder-corner viewfinder-bl" />
      <span className="viewfinder-corner viewfinder-br" />
    </span>
  );
}
