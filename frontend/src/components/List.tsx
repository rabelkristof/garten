import ListEntry from "./ListEntry";

export default function List() {
  return (
    <div className="flex w-96 flex-col gap-2 rounded-2xl border-2 border-primary p-2">
      <ListEntry />
      <ListEntry />
      <ListEntry />
      <ListEntry />
    </div>
  );
}
