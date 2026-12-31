import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Link href="/" className="brand">
          <Image src="/icon.svg" alt="" width={38} height={38} />
          Velu Murugan
        </Link>
        <a className="plain" href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
