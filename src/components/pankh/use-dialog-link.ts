import { useRef } from "react";

/**
 * A closing dialog moves focus back to its button, which cancels the scroll to
 * a section. This lets a link inside the dialog finish that scroll instead.
 */
export function useDialogLink() {
  const section = useRef("");
  return {
    follow: (hash: string) => {
      section.current = hash;
    },
    onCloseAutoFocus: (event: Event) => {
      const target = section.current && document.querySelector(section.current);
      section.current = "";
      if (!target) return;
      event.preventDefault();
      // The dialog locks the page and adds a margin in place of the scrollbar.
      // Text can still move until both are gone, so scroll after that.
      const { body } = document;
      const scroll = () => {
        if (
          body.hasAttribute("data-scroll-locked") ||
          getComputedStyle(body).marginRight !== "0px"
        )
          requestAnimationFrame(scroll);
        else target.scrollIntoView();
      };
      scroll();
    },
  };
}
