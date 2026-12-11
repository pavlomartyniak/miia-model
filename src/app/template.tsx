// Re-mounts on every navigation, so the CSS fade replays between home and series pages.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="anim-fade">{children}</div>
}
