/** Headline that rises in word by word. Screen readers get the whole sentence once. */
export function SplitText({ lead, em, start = 0 }: { lead: string; em?: string; start?: number }) {
  const words = (s: string, offset: number) =>
    s.split(" ").map((w, i) => (
      <span key={i} className="w">
        <span className="w-in" style={{ ["--w" as string]: offset + i }}>{w}</span>{" "}
      </span>
    ))
  const n = lead.split(" ").length
  return (
    <>
      <span className="sr-only">{em ? `${lead} ${em}` : lead}</span>
      <span aria-hidden="true">
        <span className="split-line">{words(lead, start)}</span>
        {em && <em className="split-line">{words(em, start + n)}</em>}
      </span>
    </>
  )
}
