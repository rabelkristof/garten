import Heading from "../Heading.tsx";
import TextInput from "../TextInput.tsx";
import TextLabel from "../TextLabel.tsx";
import PasswordInput from "../PasswordInput.tsx";
import PrimaryButtonLarge from "../PrimaryButtonLarge.tsx";
import Line from "../Line.tsx";
import Hyperlink from "../Hyperlink.tsx";

export default function Login() {
  return (
    <>
      <div className="px-32 py-16">
        <Heading text="Log In" align="left" />
        <Line align="left" />
        <div className="mt-24">
          <TextLabel text="E-mail" />
          <TextInput placeholder="Enter your email" />
        </div>
        <div className="mt-20">
          <TextLabel text="Password" />
          <PasswordInput placeholder="Enter your password" />
        </div>
      </div>
      <div className="px-32 py-[120px]">
        <div className="flex justify-end">
          <Hyperlink text="Don't have an account?" linkTo="/signup" />
          <div className="ml-8">
            <PrimaryButtonLarge label="Log In" onClick={() => {}} />
          </div>
        </div>
      </div>
    </>
  );
}
