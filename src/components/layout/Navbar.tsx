import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { NavSearch } from "./NavSearch";

const links = [
  { href: "/destinations", label: "Destinations" },
  { href: "/trips", label: "Tours" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/70 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-[1800px] items-center justify-between px-6 sm:px-10 lg:h-28 lg:px-16"
      >
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/logo-green.png"
            alt={siteConfig.name}
            width={844}
            height={524}
            className="h-12 w-auto lg:h-[4.5rem]"
            priority
          />
        </Link>

        <div className="flex items-center gap-5 lg:gap-8">
          <ul className="hidden items-center gap-8 text-[0.95rem] font-medium text-pine md:flex lg:gap-12">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-pine/60">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="hidden h-8 w-px bg-pine md:block" />
          <NavSearch />
        </div>
      </nav>
    </header>
  );
}