import Image from 'next/image';
import Item from './components/Item';

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-inter)]">
      <main className="w-full flex flex-col">
        <div className="bg-black bg-[url(/hero.png)] h-(--hero-h) w-full flex justify-center items-center">
          <div className="w-(--max-w-page) p-(--p-lr) flex justify-start">
            <div className="max-w-(--hero-w) text-white">
              <h1 className="text-2xl pb-1">Welcome to PokéMart</h1>
              <h2 className="text-base">
                Normal, fighting, electric-galore! Explore our shelves to see
                what’s in store.
              </h2>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center">
          <div className="w-(--max-w-page) pl-(--p-lr) pr-(--p-lr) pt-12 pb-12">
            <div className="pb-20">
              <h3 className="text-lg font-semibold">Beat the Heat</h3>
              <ul className="list-none flex gap-10">
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
              </ul>
            </div>
            <div className="pb-20">
              <h3 className="text-lg font-semibold">Beat the Heat</h3>
              <ul className="list-none flex gap-10">
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
              </ul>
            </div>
            <div className="pb-20">
              <h3 className="text-lg font-semibold">Beat the Heat</h3>
              <ul className="list-none flex gap-10">
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
                <li>
                  <Item />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
