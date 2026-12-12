import ProfileMenu from "../popups/ProfileMenu";
import ProfilePictureModal from "../popups/ProfilePictureModal";
import UsernameModal from "../popups/UsernameModal";

import NavBar from "../NavBar";
import HeadingSmall from "../HeadingSmall";
import Heading from "../Heading";
import PrimaryButtonLarge from "../PrimaryButtonLarge";
import TextLabel from "../TextLabel";
import PasswordInput from "../PasswordInput";
import ProfileButtonLarge from "../ProfileButtonLarge";
import { useState } from "react";

export default function Settings() {
  const [page, setPage] = useState("account");

  const [pfpOpen, SetPfpOpen] = useState(false);
  const [usernameOpen, SetUsernameOpen] = useState(false);

  function handlePfpOpen() {
    SetPfpOpen(true);
  }

  function handlePfpClose() {
    SetPfpOpen(false);
  }

  function handleUsernameOpen() {
    SetUsernameOpen(true);
  }

  function handleUsernameClose() {
    SetUsernameOpen(false);
  }

  function handleClick() {}

  return (
    <div className="h-screen overflow-hidden bg-gray">
      <ProfilePictureModal isOpen={pfpOpen} onClose={handlePfpClose} />
      <UsernameModal isOpen={usernameOpen} onClose={handleUsernameClose} />
      <NavBar />
      <div className="flex">
        <div className="flex h-screen w-96 select-none flex-col gap-y-6 bg-lightgray px-16 py-12">
          <div
            onClick={() => {
              setPage("account");
            }}

            className="cursor-pointer"
          >
            <HeadingSmall text="Account" align="left" />
          </div>
          <div
            onClick={() => {
              setPage("profile");
            }}

            className="cursor-pointer"
          >
            <HeadingSmall text="Profile" align="left" />
          </div>
        </div>

        {/* Account Settings */}

        {page == "account" && (
          <div className="w-full px-32 py-16">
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
              <PrimaryButtonLarge label="Save" onClick={handleClick} />
            </div>
          </div>
        )}

        {/* Profile Settings */}

        {page == "profile" && (
          <div className="w-full px-32 py-16">
            <Heading text="Profile Settings" align="left" />
            <div className="mt-16 flex justify-between rounded-full bg-mediumgray p-4">
              <div className="flex gap-x-4">
                <ProfileButtonLarge />
                <p className="content-center text-3xl text-primary">Username</p>
              </div>
              <div className="flex content-center gap-x-4">
                <PrimaryButtonLarge label="Change Username" onClick={handleUsernameOpen} />
                <PrimaryButtonLarge label="Change Picture" onClick={handlePfpOpen} />
              </div>
            </div>
            <div className="mt-[26rem] text-right">
              <PrimaryButtonLarge label="Save" onClick={handleClick} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
