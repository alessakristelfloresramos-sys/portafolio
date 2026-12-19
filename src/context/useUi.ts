import { useContext } from "react";
import { UiContext } from "./ui-context.ts";

export function useUi() {
  const value = useContext(UiContext);
  if (!value) {
    throw new Error("useUi debe usarse dentro de UiProvider");
  }
  return value;
}
