export default function WorkspaceMetrics({ items, selected, onSelect, label }) {
  return (
    <div className="workspace-metrics" role="group" aria-label={label}>
      {items.map(({ key, label: name, value, Icon }) => {
        const content = <>
          <span className="metric-icon"><Icon size={18} aria-hidden="true" /></span>
          <span className="metric-name">{name}</span>
          <strong>{value}</strong>
        </>;
        return onSelect
          ? <button className="workspace-metric" key={key} type="button" aria-pressed={selected === key} onClick={() => onSelect(key)}>{content}</button>
          : <div className="workspace-metric" key={key}>{content}</div>;
      })}
    </div>
  );
}
