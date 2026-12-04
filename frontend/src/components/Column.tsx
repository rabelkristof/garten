import PrimaryButton from "./PrimaryButton";
import Task from "./Task";

export default function Column(props: { title: string }) {
  return (
    <div className="rounded-3xl border-4 border-primary py-12">
      <h1 className="text-center text-4xl font-bold text-primary">{props.title}</h1>
      <div className="mt-6 flex h-[29rem] w-full flex-col gap-y-4 overflow-y-scroll px-8">
        <Task title="Task Name 1" />
        <Task title="Task Name 2" />
        <Task title="Task Name 3" />
        <Task title="Task Name 4" />
        <Task title="Task Name 5" />
      </div>
      <div className="mt-6 text-center">
        <PrimaryButton label="Add Task" />
      </div>
    </div>
  );
}
