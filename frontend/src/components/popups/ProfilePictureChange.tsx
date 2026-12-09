import { useState, type EventHandler } from "react";
import PrimaryButton from "../PrimaryButton";

export default function ProfilePictureChange() {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleClick() {}

  return (
    <div className="flex flex-col gap-y-4 rounded-2xl bg-background p-8 text-center">
      <div
        className="cursor-pointer rounded-2xl border-2 border-lightgray px-12 py-24"
        onClick={handleClick}
      >
        <p className="text-muted">Upload profile picture here</p>
      </div>
      <div>
        <PrimaryButton label="Done" onClick={handleClick} />
      </div>
    </div>
  );
}
