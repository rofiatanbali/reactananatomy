// FEATURECARD — one reusable component, used 8 times with different PROPS.
// Write it once, use it everywhere: that is the main idea of React.
export default function FeatureCard({ icon, tag, title, text, file }) {
  return (
    <div className="card">
      <div className="card-icon" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <code className="tag-pill">{tag}</code>
      <p>{text}</p>
      <small className="file-hint">📁 {file}</small>
    </div>
  );
}
