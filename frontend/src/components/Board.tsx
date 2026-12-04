import Column from "./Column";

export default function Board() {
  return (
    <div className="flex justify-between gap-x-[1.65rem] overflow-x-scroll rounded-3xl bg-background p-6">
      <Column title="Column 1" />
      <Column title="Column 2" />
      <Column title="Column 3" />
      <Column title="Column 4" />
      <Column title="Column 5" />
    </div>
  );
}
