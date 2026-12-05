import NavBar from "../NavBar";
import HeadingSmall from "../HeadingSmall";
import Heading from "../Heading";
import ProfileButtonLarge from "../ProfileButtonLarge";

export default function Settings() {
  return (
    <div className="bg-gray h-screen">
      <NavBar />
      <div className="flex">
        <div className="bg-lightgray flex h-screen w-96 select-none flex-col gap-y-6 px-16 py-12">
          <HeadingSmall text="Account" align="left" />
          <HeadingSmall text="Profile" align="left" />
        </div>
        <div className="px-32 py-16">
          <Heading text="Profile Settings" align="left" />
          <div className="mt-16 flex gap-x-8">
            <ProfileButtonLarge />
            <p className="mb-6 content-center text-3xl text-primary">Username</p>
          </div>
        </div>
      </div>
    </div>
  );
}
