import { Link } from "react-router";

import NavBar from "../NavBar.tsx";
import ProjectCard from "../ProjectCard.tsx";

export default function Projects() {
  return (
    <div className="h-screen bg-gray">
      <div>
        <NavBar />
      </div>
      <div className="mt-[25vh] flex justify-center">
        <Link to={"/projects/new"}>
          <ProjectCard text="+" />
        </Link>
        <ProjectCard text="..." />
        <ProjectCard text="..." />
        <ProjectCard text="..." />
      </div>
    </div>
  );
}
