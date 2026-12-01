import ListEntry from "./ListEntry";

export default function List() {
  return (
    <div className="flex h-[196px] w-96 flex-col gap-2 overflow-y-scroll rounded-2xl border-2 border-primary p-2">
      <ListEntry />
      <ListEntry />
      <ListEntry />
      <ListEntry />
    </div>
  );
}
