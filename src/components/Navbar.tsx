import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white">
      <ul className="flex flex-col md:flex-row gap-4 p-4 justify-center">
        <li>
          <Link href="/" className="hover:text-yellow-400">Home</Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-yellow-400">About</Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}