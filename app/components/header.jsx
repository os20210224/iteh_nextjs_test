import Image from "next/image";

export default function Header() {
    return (
        <div className="flex flex-row items-center justify-between margin-12 border">
            <Image
                className="border align-left"
                src={"/images/feder.png"}
                alt="logo"
                width={100}
                height={100}
            />
            <h1>naslov</h1>
            <button className="border">likvidacija</button>
        </div>
    );
}