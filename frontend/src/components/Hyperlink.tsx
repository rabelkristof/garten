export default function Hyperlink(props: { text: string; href: string }) {
  return (
    <a
      href={props.href}
      className="content-center text-2xl text-secondary decoration-primary hover:underline"
    >
      {props.text}
    </a>
  );
}
