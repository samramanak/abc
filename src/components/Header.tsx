import Image from "next/image";

export default function Header() {
  return (
    <header className="flex items-center gap-3 p-4 bg-blue-600 text-white">
      <Image src="/logo.png" alt="Logo" width={40} height={40} />
      <h1 className="text-xl font-bold">My Website</h1>
    </header>
  );
}