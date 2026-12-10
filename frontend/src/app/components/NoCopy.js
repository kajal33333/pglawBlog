"use client";
import { useEffect } from "react";

const NoCopy = () => {
  useEffect(() => {
    const disableCopy = (event) => event.preventDefault();

    const disableKeyShortcuts = (event) => {
      if (
        (event.ctrlKey && ["c", "x", "v"].includes(event.key)) || // Windows
        (event.metaKey && ["c", "x", "v"].includes(event.key)) // Mac
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", disableCopy); // Disable right-click
    document.addEventListener("copy", disableCopy); // Disable copy
    document.addEventListener("cut", disableCopy); // Disable cut
    document.addEventListener("selectstart", disableCopy); // Prevent selection
    document.addEventListener("keydown", disableKeyShortcuts); // Block Ctrl + C, Ctrl + X, Ctrl + V

    return () => {
      document.removeEventListener("contextmenu", disableCopy);
      document.removeEventListener("copy", disableCopy);
      document.removeEventListener("cut", disableCopy);
      document.removeEventListener("selectstart", disableCopy);
      document.removeEventListener("keydown", disableKeyShortcuts);
    };
  }, []);

  return null; // This component only runs JavaScript, no UI needed
};

export default NoCopy;
