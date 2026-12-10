import Heading from "../Heading";
import Line from "../Line";
import TextLabel from "../TextLabel";
import TextInput from "../TextInput";
import List from "../List";
import SecondaryButton from "../SecondaryButton";
import PrimaryButtonLarge from "../PrimaryButtonLarge";

export default function EditProject() {
  return (
    <>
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
                <SecondaryButton label="Add Column" />
              </div>
            </div>
          </div>
          <div className="ml-48">
            <TextLabel text="Roles" />
            <List />
            <div className="mt-4">
              <SecondaryButton label="Add Role" />
            </div>
          </div>
          <div className="ml-48">
            <TextLabel text="Labels" />
            <List />
            <div className="mt-4">
              <SecondaryButton label="Add Label" />
            </div>
          </div>
        </div>
      </div>
      <div className="px-32 py-8">
        <div className="flex justify-end">
          <div className="ml-8">
            <PrimaryButtonLarge label="Save Changes" onClick={() => {}} />
          </div>
        </div>
      </div>
    </>
  );
}
