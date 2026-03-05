// components/SpecialButton.tsx
// This component demonstrates the use of CSS Modules for scoped styling.
// It is a Client Component because it will handle a click event.

"use client"; // Mark as a Client Component for interactivity

import styles from "./styles/SpecialButton.module.css"; // Import the CSS Module

export default function SpecialButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className={styles.specialButton} onClick={onClick}>
      {children}
    </button>
  );
}
