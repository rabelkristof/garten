import Heading from "../Heading";
import Line from "../Line";
import TextLabel from "../TextLabel";
import TextInput from "../TextInput";
import List from "../List";

export default function NewProject() {
  return (
    <>
      <div className="px-32 py-16">
        <Heading text="New Project" align="left" />
        <Line align="left" />
        <div className="mt-24">
          <TextLabel text="Project Name" />
          <TextInput placeholder="Name your project" />
        </div>
        <div className="mt-20">
          <TextLabel text="Columns" />
          <List />
        </div>
      </div>
    </>
  );
}
