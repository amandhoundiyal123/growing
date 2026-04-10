export default function PageWrapper({ title, subtitle, right, children }) {
  return (<div className="page-shell"><header className="page-header"><div><p className="eyebrow">GrowthQuest</p><h1>{title}</h1>{subtitle ? <p className="subtle">{subtitle}</p> : null}</div>{right}</header><main className="page-body">{children}</main></div>);
}
