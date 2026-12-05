export default function HeadingSmall(props: { text: string; align: string }) {
  return (
    <>
      {props.align == "left" && (
        <h1 className="text-left text-3xl font-bold text-heading">{props.text}</h1>
      )}
      {props.align == "center" && (
        <h1 className="text-center text-3xl font-bold text-heading">{props.text}</h1>
      )}
      {props.align == "right" && (
        <h1 className="text-right text-3xl font-bold text-heading">{props.text}</h1>
      )}
    </>
  );
}
