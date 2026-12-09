import type { MouseEventHandler } from "react";

export default function PrimaryButton(props: {
  label: string;
  onClick: MouseEventHandler<HTMLElement>;
}) {
  return (
    <button
      className="rounded-full bg-gradient-to-r from-primary to-secondary px-10 py-[0.6rem] text-xl text-background"
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}
