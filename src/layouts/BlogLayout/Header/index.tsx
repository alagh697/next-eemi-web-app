import Image from "next/image";
import Link from "next/link";
import React from "react";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black border-b border-stone-100/50 text-stone-200">
      <div className="w-11/12 mx-auto py-3 flex justify-between items-center font-body">
        {/* Logo */}
        <Image
          src={`vercel.svg`}
          className="object-contain"
          width={25}
          height={25}
          alt="logo"
        />
        {/* Nav */}
        <nav>
          <ul className="flex gap-3 items-center">
            <li>
              <Link href={"#"}>{`Tendances`}</Link>
            </li>
            <li>
              <Link href={"#"}>{`News`}</Link>
            </li>
          </ul>
        </nav>

        {/* Call to Action */}
        <button className="bg-red-500 px-4 py-2 rounded-full flex justify-center items-center">
          {`S'abboner`}
        </button>
      </div>
    </header>
  );
}

export default Header;
