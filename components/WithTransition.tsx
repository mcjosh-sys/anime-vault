import React, { useTransition } from "react";

type WithTransitionProps = {
  children: ((
    isPending: boolean,
    startTransition: React.TransitionStartFunction
  ) => React.ReactNode) | React.ReactNode
} 

export default function WithTransition({ children }: WithTransitionProps) {
  const [isPending, startTransition] = useTransition();
  if (typeof children === "function") {
    return <>{children(isPending, startTransition)}</>;
  }
  return <>{children}</>;
}
