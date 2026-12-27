export default function Error(props: { type: string; id: string }) {
  let errorText = "";

  if (props.type == "username") {
    errorText = "Username must be 3-50 characters long, must only have A-Z, 0-9 and _";
  }

  if (props.type == "email") {
    errorText = "E-mail must be 6-100 characters long, must be properly formatted";
  }

  if (props.type == "password") {
    errorText = "Password must be 8-500 characters long";
  }

  if (props.type == "password2") {
    errorText = "Password does not match";
  }

  return (
    <>
      <p className="absolute w-96 text-failure" id={props.id}>
        {errorText}
      </p>
    </>
  );
}
