import { Link } from "react-router";

export default function Hyperlink(props: { text: string; linkTo: string }) {
  return (
    <Link to={props.linkTo}>
      <a className="content-center text-2xl text-secondary decoration-primary hover:underline">
        {props.text}
      </a>
    </Link>
  );
}
