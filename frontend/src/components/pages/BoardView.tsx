import NavBar from "../NavBar";
import Board from "../Board";

export default function BoardView() {
  return (
    <div className="bg-gray h-screen">
      <NavBar />
      <div className="mx-auto px-56 pt-14">
        <Board />
      </div>
    </div>
  );
}
