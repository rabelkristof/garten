import { Link } from "react-router";

import ProfileButton from "./ProfileButton.tsx";
import SecondaryButton from "./SecondaryButton.tsx";
import PrimaryButton from "./PrimaryButton.tsx";

export default function NavBar() {
  return (
    <nav className="flex w-full bg-background px-4 py-3">
      <div className="mr-auto">
        <Link to={"/account"}>
          <ProfileButton />
        </Link>
      </div>
      <div className="flex w-[19rem] justify-between text-right">
        <Link to={"/login"}>
          <SecondaryButton label="Log In" onClick={() => {}} />
        </Link>
        <Link to={"/signup"}>
          <PrimaryButton label="Sign Up" onClick={() => {}} />
        </Link>
      </div>
    </nav>
  );
}
