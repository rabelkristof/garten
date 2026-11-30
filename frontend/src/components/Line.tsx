export default function Line(props: { align: string }) {
  return (
    <>
      {props.align == "left" && (
        <div className="mr-auto mt-3 h-2 w-24 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
      )}
      {props.align == "center" && (
        <div className="mx-auto mt-3 h-2 w-24 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
      )}
      {props.align == "right" && (
        <div className="ml-auto mt-3 h-2 w-24 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
      )}
    </>
  );
}
