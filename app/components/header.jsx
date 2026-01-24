import Image from "next/image";

export default function Header() {
    return (
        <div className="flex flex-row items-center justify-between border">
            <a href="/" className="border">
            <Image
                className="hover:bg-blue-500"
                src={"/images/feder.png"}
                alt="logo"
                width={100}
                height={100}
            />
            </a>
            <h1 className="font-bold">F E D E R</h1>
            <a href="/likvidacija"><button className="border hover:bg-red-500 p-9.5">likvidacija</button></a>
        </div>
    );
}