import TaskLabel from "./TaskLabel";

export default function Task(props: { title: string }) {
  return (
    <div className="flex w-96 flex-col gap-y-4 rounded-2xl border-2 border-primary p-4 text-2xl">
      <div>
        <p>{props.title}</p>
      </div>
      <div className="flex justify-between">
        <TaskLabel text="Label 1" />
        <div className="content-center">
          <p>PFPS</p>
        </div>
      </div>
    </div>
  );
}
