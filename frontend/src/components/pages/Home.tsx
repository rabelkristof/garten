import NavBar from "../NavBar.tsx";
import Banner from "../Banner.tsx";
import Heading from "../Heading.tsx";
import Line from "../Line.tsx";
import Paragraph from "../Paragraph.tsx";
import Footer from "../Footer.tsx";

export default function Home() {
  return (
    <>
      <NavBar />
      <Banner text="Experience Perfection." />
      <div className="mx-auto mt-16 w-fit">
        <Heading text="Why Garten?" align="center" />
        <Line align="center" />
      </div>
      <Paragraph text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, praesentium? Maxime consequatur autem ut repellat! Placeat amet facilis magni fugiat ratione tenetur autem velit perferendis?" />
      <Paragraph text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, dignissimos esse deserunt accusantium inventore hic est vitae natus provident quis corporis quas delectus saepe harum beatae sint odio at vero alias eum, quibusdam cum quidem? Consequatur minima labore quis quo harum unde dolorem et? Autem magni a consequuntur quaerat perspiciatis iusto soluta magnam blanditiis quia voluptatibus. Nobis necessitatibus eaque unde quasi explicabo eos delectus itaque ipsum, tenetur dolorem, corrupti similique esse, cupiditate amet iure porro!" />
      <Paragraph text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate pariatur, dolore qui aspernatur tenetur veniam et reprehenderit a quasi voluptatem maiores expedita exercitationem? Velit animi pariatur laborum, est odit ullam. Iste, error reiciendis. Ipsum quidem, reiciendis illum eum sunt quis deserunt molestias fugiat ducimus dolorem." />
      <Footer />
    </>
  );
}
