export default function PasswordInput(props: { placeholder: string; id: string; ref: any }) {
  return (
    <input
      type="password"
      placeholder={props.placeholder}
      className="rounded-3xl border-2 border-muted px-8 py-4 text-2xl focus:border-primary focus:outline-none"
      id={props.id}
      ref={props.ref}
    />
  );
}
