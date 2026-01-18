import Image from "next/image"

export default function Test() {
    return (
        <Image className="flex flex-col items-center"
            src="/images/feder.png"
            alt={"feder slika"}
            width={500}
            height={500}
        />
    );
}