import { forwardRef, memo } from "react";
import type { ForwardContainerPick } from "@/shared/types/shared";


const ForwardContainer = memo(
    forwardRef<HTMLDivElement, ForwardContainerPick>(
        ({ children, className, ...rest }, ref) => {
          return (
              <div ref={ ref } className={ className } { ...rest }>
                { children }
              </div>
          );
        },
    ),
);

ForwardContainer.displayName = "ForwardContainer";

export { ForwardContainer };