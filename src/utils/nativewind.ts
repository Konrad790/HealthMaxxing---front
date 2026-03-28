import { cssInterop } from "nativewind";
import { MotiView, MotiText } from "moti";

export function registerCustomComponents() {
  cssInterop(MotiView, {
    className: {
      target: "style",
    },
  });

  cssInterop(MotiText, {
    className: {
      target: "style",
    },
  });
}
