import NavBar from "../NavBar";
import Heading from "../Heading";
import Board from "../Board";

export default function BoardView() {
  return (
    <div className="h-screen bg-gray">
      <NavBar />
      <div className="px-32 py-16">
        <Heading text="Project Name" align="left" />
      </div>
      <div className="mx-auto px-56">
        <Board />
      </div>
    </div>
  );
}
