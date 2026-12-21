import { Link } from "react-router";

export default function Hyperlink(props: { text: string; linkTo: string }) {
  return (
    <Link
      to={props.linkTo}
      className="content-center text-2xl text-secondary decoration-primary hover:underline"
    >
      {props.text}
    </Link>
  );
}
