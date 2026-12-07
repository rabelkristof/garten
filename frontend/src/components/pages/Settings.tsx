import NavBar from "../NavBar";
import HeadingSmall from "../HeadingSmall";
import Heading from "../Heading";
import PrimaryButtonLarge from "../PrimaryButtonLarge";
import TextLabel from "../TextLabel";
import PasswordInput from "../PasswordInput";
import ProfileButtonLarge from "../ProfileButtonLarge";

export default function Settings() {
  return (
    <div className="bg-gray h-screen overflow-hidden">
      <NavBar />
      <div className="flex">
        <div className="bg-lightgray flex h-screen w-96 select-none flex-col gap-y-6 px-16 py-12">
          <HeadingSmall text="Account" align="left" />
          <HeadingSmall text="Profile" align="left" />
        </div>

        {/* Account Settings */}

        <div className="px-32 py-16">
          <Heading text="Account Settings" align="left" />
          <div className="mt-24">
            <TextLabel text="Current Password" />
            <PasswordInput placeholder="Enter current password" />
          </div>
          <div className="mt-20 flex">
            <div>
              <TextLabel text="New Password" />
              <PasswordInput placeholder="Enter new password" />
            </div>
            <div className="ml-8">
              <TextLabel text="Verify New Password" />
              <PasswordInput placeholder="Re-enter new password" />
            </div>
          </div>
          <div className="mt-40 text-right">
            <PrimaryButtonLarge label="Save" />
          </div>
        </div>

        {/* Profile Settings */}

        {/* <div className="px-32 py-16">
          <Heading text="Profile Settings" align="left" />
          <div className="bg-mediumgray mt-16 flex gap-x-96 rounded-full p-4">
            <div className="flex gap-x-4">
              <ProfileButtonLarge />
              <p className="content-center text-3xl text-primary">Username</p>
            </div>
            <div className="flex content-center gap-x-4">
              <PrimaryButtonLarge label="Change Username" />
              <PrimaryButtonLarge label="Change Picture" />
            </div>
          </div>
          <div className="mt-[26rem] text-right">
            <PrimaryButtonLarge label="Save" />
          </div>
        </div> */}
      </div>
    </div>
  );
}
