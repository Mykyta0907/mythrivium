"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoMark, navLinks } from "@/shared/config/constants";
import "./SiteHeader.scss";


export default function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  const renderLinks = () => navLinks.map((link) => (
      <li key={ link.href }>
        <Link
            href={ link.href }
            aria-current={ pathname.startsWith(link.href) ? "page" : undefined }
            onClick={ closeMenu }
        >
          { link.label }
        </Link>
      </li>
  ));

  return (
      <header className="site-header">
        <div className="wrap site-header__bar">
          <Link className="site-header__brand" href="/">
            <Image src={ logoMark } alt="" width={ 36 } height={ 36 }/>
            Mythrivium
          </Link>
          <nav className="site-header__nav" aria-label="Main">
            <ul>{ renderLinks() }</ul>
          </nav>
          <div className="site-header__actions">
            <Link className="button" href="/contacts">Start a project</Link>
            <button type="button" className="site-header__toggle" onClick={ () => menu.current?.showModal() }>
              Menu
            </button>
          </div>
        </div>
        <dialog ref={ menu } className="site-menu" aria-label="Menu">
          <button type="button" className="site-header__toggle" onClick={ closeMenu }>Close</button>
          <nav aria-label="Menu">
            <ul>{ renderLinks() }</ul>
          </nav>
        </dialog>
      </header>
  );
}
