import "./theme.styles.css";

export function Theme({ theme }) {
  return <h3 className="theme-title">{theme.name}</h3>;
}
