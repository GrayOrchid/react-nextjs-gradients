import gradientsArray from "./gradientsArray";
import GradientsList from "./components/gradients/GradientsList";
import HomePageText from "./components/homepageComponents/HomePageText";

export default function Home() {

  return (
    <div className="homepage">
      <HomePageText />
      <GradientsList gradients={gradientsArray} />
    </div>
  );
}
