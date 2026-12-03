export default function Task(props: { title: string }) {
  return (
    <div className="rounded-2xl border-2 border-primary p-4 text-2xl">
      <p>{props.title}</p>
    </div>
  );
}
