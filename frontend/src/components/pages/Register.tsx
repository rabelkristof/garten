import Heading from "../Heading.tsx";
import TextInput from "../TextInput.tsx";
import TextLabel from "../TextLabel.tsx";
import PasswordInput from "../PasswordInput.tsx";
import PrimaryButtonLarge from "../PrimaryButtonLarge.tsx";
import Line from "../Line.tsx";
import Hyperlink from "../Hyperlink.tsx";

export default function Register() {
  return (
    <>
      <div className="px-32 py-16">
        <Heading text="Sign Up" align="left" />
        <Line align="left" />
        <div className="mt-24 flex">
          <div>
            <TextLabel text="Username" />
            <TextInput placeholder="Enter your username" />
          </div>
          <div className="ml-8">
            <TextLabel text="E-mail" />
            <TextInput placeholder="Enter your email" />
          </div>
        </div>
        <div className="mt-20 flex">
          <div>
            <TextLabel text="Password" />
            <PasswordInput placeholder="Enter your password" />
          </div>
          <div className="ml-8">
            <TextLabel text="Verify Password" />
            <PasswordInput placeholder="Re-enter your password" />
          </div>
        </div>
      </div>
      <div className="px-32 py-[120px]">
        <div className="flex justify-end">
          <Hyperlink text="Already have an account?" linkTo="/login" />
          <div className="ml-8">
            <PrimaryButtonLarge label="Sign Up" onClick={() => {}} />
          </div>
        </div>
      </div>
    </>
  );
}
