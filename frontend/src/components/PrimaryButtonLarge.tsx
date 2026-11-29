export default function PrimaryButtonLarge(props: { label: string }) {
  return (
    <button className="rounded-full bg-gradient-to-r from-primary to-secondary px-16 py-4 text-3xl text-background">
      {props.label}
    </button>
  );
}
