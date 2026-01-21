import Feder from "./feder/page"

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-row items-center">
        <a href="feder"><Feder /></a>
        <div>
          <h1 className="font-bold text-[100px]">FEDERACIJA FEDER</h1>
          <h2 className="text-[33px]">Dobrodosli u FEDERACIJU FEDERA ako ne volite FEDERE bicete</h2>
          <h2 className="font-bold text-[115px]"><a href="likvidacija">L I K V I D I R A N I</a></h2>
        </div>
        <a href="feder"><Feder /></a>
      </div>
    </div>
  );
}
