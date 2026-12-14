import { useState } from "react";
import Heading from "../Heading";
import Line from "../Line";
import TextLabel from "../TextLabel";
import TextInput from "../TextInput";
import List from "../List";
import SecondaryButton from "../SecondaryButton";
import PrimaryButtonLarge from "../PrimaryButtonLarge";
import NewRoleModal from "../popups/NewRoleModal";
import NewLabelModal from "../popups/NewLabelModal";
import NewColumnModal from "../popups/NewColumnModal";

export default function EditProject() {
  const [columnOpen, setColumnOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [labelOpen, setLabelOpen] = useState(false);

  function handleColumnOpen() {
    setColumnOpen(true);
  }

  function handleColumnClose() {
    setColumnOpen(false);
  }

  function handleRoleOpen() {
    setRoleOpen(true);
  }

  function handleRoleClose() {
    setRoleOpen(false);
  }

  function handleLabelOpen() {
    setLabelOpen(true);
  }

  function handleLabelClose() {
    setLabelOpen(false);
  }

  function handleClick() {}

  return (
    <>
      <NewColumnModal isOpen={columnOpen} onClose={handleColumnClose} />
      <NewRoleModal isOpen={roleOpen} onClose={handleRoleClose} />
      <NewLabelModal isOpen={labelOpen} onClose={handleLabelClose} />
      <div className="px-32 pt-16">
        <Heading text="Edit Project" align="left" />
        <Line align="left" />
        <div className="mt-24 flex">
          <div>
            <TextLabel text="Project Name (Project 1)" />
            <TextInput placeholder="Rename your project" />
            <div className="mt-20">
              <TextLabel text="Columns" />
              <List />
              <div className="mt-4">
                <SecondaryButton label="Add Column" onClick={handleColumnOpen} />
              </div>
            </div>
          </div>
          <div className="ml-48">
            <TextLabel text="Roles" />
            <List />
            <div className="mt-4">
              <SecondaryButton label="Add Role" onClick={handleRoleOpen} />
            </div>
          </div>
          <div className="ml-48">
            <TextLabel text="Labels" />
            <List />
            <div className="mt-4">
              <SecondaryButton label="Add Label" onClick={handleLabelOpen} />
            </div>
          </div>
        </div>
      </div>
      <div className="px-32 py-8">
        <div className="flex justify-end">
          <div className="ml-8">
            <PrimaryButtonLarge label="Save Changes" onClick={handleClick} />
          </div>
        </div>
      </div>
    </>
  );
}
