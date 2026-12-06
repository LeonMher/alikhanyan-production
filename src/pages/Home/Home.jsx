import "./Home.css";
import { useState, useEffect } from "react";
import MusicLoader from "../../components/MusicLoader";
import ProductionLogo from "../../assets/logos/alikhanyans_project.png";
import Studio from "../../assets/logos/alikhanyans_studio.png";
import AvosSchoolLogo from "../../assets/logos/avos_school.PNG";
import { Link } from "react-router";

const Home = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const img = new window.Image();
    img.src = "https://res.cloudinary.com/ds06qiycz/image/upload/v1758738791/instruments_xqsgmi.jpg";
    img.onload = () => setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="home-container flex justify-center items-center min-h-screen">
        <MusicLoader />
      </div>
    );
  }

  return (
    <div className="home-container flex justify-center items-center ">
      <h1 className="sr-only">
        Alikhanyan — Ալիխանյան | official site for Alikhanyan Production
      </h1>
      <p className="sr-only">
        Alikhanyan (Ալիխանյան) is the official website of Alikhanyan Production
        in Yerevan, Armenia: Alikhanyan&apos;s Project Orchestra, Alikhanyan
        Studio recording rooms, Avos School music lessons, and Astgheri Gorcaran
        (Астхери Горцаран), a children&apos;s producer center. Phone: 055-241-333.
        Address: Mashtots Avenue 8/11.
      </p>
      <div className="flex w-full max-w-[1400px] flex-wrap items-center justify-center gap-x-8 gap-y-8 px-4 py-8 md:gap-x-14">
        <Link to="/alikhanyans-project" aria-label="Alikhanyan's Project Orchestra">
          <img
            className="w-[120px] logo-hover-scale cursor-pointer md:w-[210px]"
            src={ProductionLogo}
            alt="Alikhanyan's Project Orchestra"
          />
        </Link>
        <Link to="/alikhanyan-studio" aria-label="Alikhanyan Studio">
          <img
            className="w-[160px] logo-hover-scale cursor-pointer md:w-[420px] xl:w-[500px]"
            src={Studio}
            alt="Alikhanyan Studio music rooms"
          />
        </Link>
        <Link to="/avosschool" aria-label="Avos School">
          <img
            className="w-[130px] logo-hover-scale cursor-pointer md:w-[230px]"
            src={AvosSchoolLogo}
            alt="Avos School music education"
          />
        </Link>
        <Link
          to="/astgheri-gorcaran"
          aria-label="Астхери Горцаран — детский продюсерский центр"
        >
          <img
            className="w-[140px] logo-hover-scale cursor-pointer md:w-[230px]"
            src="/astgheri-gorcaran/logo.jpg"
            alt="Астхери Горцаран — детский продюсерский центр"
          />
        </Link>
      </div>
    </div>
  );
};

export default Home;
