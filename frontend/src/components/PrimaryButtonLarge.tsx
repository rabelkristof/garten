import type { MouseEventHandler } from "react";

export default function PrimaryButtonLarge(props: {
  label: string;
  onClick: MouseEventHandler<HTMLElement>;
}) {
  return (
    <button
      className="rounded-full bg-gradient-to-r from-primary to-secondary px-12 py-3 text-2xl text-background"
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
