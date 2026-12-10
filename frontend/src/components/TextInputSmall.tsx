export default function TextInputSmall(props: { placeholder: string }) {
  return (
    <input
      type="text"
      placeholder={props.placeholder}
      className="rounded-2xl border-2 border-muted px-6 py-3 text-xl focus:border-primary focus:outline-none"
    />
  );
}
