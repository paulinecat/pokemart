import Image from 'next/image';

export default function Item() {
  return (
    <div>
      <div>
        <Image
          src="/025.png"
          alt="Pikachu"
          width="300"
          height="300"
        />
      </div>
      <div className="flex justify-between">
        <p>Pikachu</p>
        <p>$15.00</p>
      </div>
    </div>
  );
}
