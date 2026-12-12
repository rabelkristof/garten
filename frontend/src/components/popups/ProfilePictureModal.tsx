import PrimaryButton from "../PrimaryButton";

export default function ProfilePictureModal(props: { isOpen: boolean; onClose: () => void }) {
  function handleClick() {
    document.getElementById("file-input").click();
  }

  return (
    props.isOpen && (
      <div className="absolute h-full w-full bg-lightgray bg-opacity-75">
        <div className="mx-auto flex w-96 translate-y-64 flex-col gap-y-4 rounded-2xl bg-background p-8 text-center">
          <div
            className="cursor-pointer rounded-2xl border-2 border-lightgray px-12 py-24"
            onClick={handleClick}
          >
            <input type="file" className="hidden" id="file-input" />
            <p className="text-muted">Upload profile picture here</p>
          </div>
          <div>
            <PrimaryButton label="Done" onClick={props.onClose} />
          </div>
        </div>
      </div>
    )
  );
}
