import PrimaryButton from "../PrimaryButton";
import TextInputSmall from "../TextInputSmall";

export default function UsernameModal() {
  function handleClick() {}

  return (
    <div className="flex flex-col gap-y-4 rounded-2xl bg-background p-8 text-center">
      <div>
        <TextInputSmall placeholder="Enter new username" />
      </div>
      <div>
        <PrimaryButton label="Done" onClick={handleClick} />
      </div>
    </div>
  );
}
