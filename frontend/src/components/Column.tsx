import PrimaryButton from "./PrimaryButton";
import Task from "./Task";

export default function Column(props: { title: string }) {
  return (
    <div className="rounded-3xl border-4 border-primary px-36 py-12">
      <h1 className="text-4xl font-bold text-primary">{props.title}</h1>

      <div className="mt-6 flex w-full flex-col justify-between">
        <Task title="Task 1" />
        <Task title="Task 2" />
      </div>
      <div className="mt-6">
        <PrimaryButton label="Add Task" />
      </div>
    </div>
  );
}
