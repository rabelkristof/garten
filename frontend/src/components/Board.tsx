import Column from "./Column";

export default function Board() {
  return (
    <div className="flex justify-between rounded-3xl bg-background p-6">
      <Column title="Column 1" />
      <Column title="Column 2" />
      <Column title="Column 3" />
    </div>
  );
}
