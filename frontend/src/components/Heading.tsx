export default function Heading(props: { text: string; align: string }) {
  return (
    <>
      {props.align == "left" && (
        <h1 className="text-left text-5xl font-bold text-heading">{props.text}</h1>
      )}
      {props.align == "center" && (
        <h1 className="text-center text-5xl font-bold text-heading">{props.text}</h1>
      )}
      {props.align == "right" && (
        <h1 className="text-right text-5xl font-bold text-heading">{props.text}</h1>
      )}
    </>
  );
}
