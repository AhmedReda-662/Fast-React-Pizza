import { Link } from "react-router-dom";

export default function Button({ children, disabled, to, type, onClick }) {
  const base =
    "bg-yellow-400 uppercase font-semibold text-sm text-stone-800 tracking-wide  hover:bg-yellow-300 transition-colors duration-300 focus:outline-none focus:ring focus:ring-yellow-300 foucs:ring-offset-2 disabled:cursor-not-allowed inline-block ";
  const styles = {
    primary: base + "px-4 py-3 md:px-6 md:py-4 rounded-lg",
    small: base + "px-4 py-2 md:px-5 md:py-2.5 text-xs rounded-lg",
    secondary:
      "text-sm border-2 px-4 py-2.5 md:px-6 md:py-4 border-stone-200 ppercase font-semibold text-stone-400 tracking-wide rounded-lg hover:bg-stone-300 transition-colors duration-300 focus:outline-none focus:ring focus:ring-stone-300 foucs:ring-offset-2 disabled:cursor-not-allowed inline-block md:py-3.5 hover:text-stone-800 rounded-lg",
    round: base + "px-2.5 py-1 md:px-3.5 md:py-2 text-sm rounded-full",
  };
  if (to) {
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button onClick={onClick} disabled={disabled} className={styles[type]}>
        {children}
      </button>
    );
  }
  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}
