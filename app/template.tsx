/** Re-mounts on every page change: a short curtain lifts to reveal the new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden="true" />
      {children}
    </>
  )
}
