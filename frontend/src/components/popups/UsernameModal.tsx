import PrimaryButton from "../PrimaryButton";
import TextInputSmall from "../TextInputSmall";

export default function UsernameModal(props: { isOpen: boolean; onClose: () => void }) {
  return (
    props.isOpen && (
      <div className="absolute h-full w-full bg-lightgray bg-opacity-75">
        <div className="mx-auto flex w-96 translate-y-64 flex-col gap-y-4 rounded-2xl bg-background p-8 text-center">
          <div>
            <TextInputSmall placeholder="Enter new username" />
          </div>
          <div>
            <PrimaryButton label="Done" onClick={props.onClose} />
          </div>
        </div>
      </div>
    )
  );
}
