export default function TaskLabel(props: { text: string }) {
  return (
    <div className="content-center rounded-xl bg-primary px-2 text-xl text-background">
      <p>{props.text}</p>
    </div>
  );
}
