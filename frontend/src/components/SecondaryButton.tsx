import type { MouseEventHandler } from "react";

export default function SecondaryButton(props: {
  label: string;
  onClick: MouseEventHandler<HTMLElement>;
}) {
  return (
    <button
      className="rounded-full border-2 border-primary bg-background px-10 py-2 text-xl text-primary"
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
