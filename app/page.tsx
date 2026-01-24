import Feder from "./feder/page"
import Header from "./components/header"

export default function Home() {
  return (
    <div>
      <div className="flex flex-col items-center text-justify">
        <h1 className="font-bold text-[9vw]">FEDERACIJA FEDER</h1>
        <h2 className="text-[3vw]">Dobrodosli u FEDERACIJU FEDERA ako ne volite FEDERE bicete</h2>
        <h2 className="font-bold text-[10.4vw] "><a href="likvidacija" className="hover:text-red-500">L I K V I D I R A N I</a></h2>
      </div>
    </div>
  );
}
