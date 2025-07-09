import Image from 'next/image';

export default function Navbar() {
  return (
    <div className="bg-red-600">
      <header className="m-0 m-auto max-w-(--max-w-page) h-(--nav-h) flex items-center p-(--p-lr)">
        <Image
          src="/logo.svg"
          alt="PokéMart logo"
          width={126}
          height={26}
          priority
        />
      </header>
    </div>
  );
}
