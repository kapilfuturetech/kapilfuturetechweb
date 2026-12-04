"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { companyContact } from "@/config/site";
import styles from "@/styles/common/navbar.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Products", categories: [
    { label: "Software", href: "/#software" },
    { label: "Hardware", href: "/#hardware" },
  ] },
  { label: "Gallery", href: "/gallery" },
  { label: "Mission & Vision", href: "/#mission-vision" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const productsItem = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!productsExpanded) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !productsItem.current?.contains(event.target)) {
        setProductsExpanded(false);
      }
    }

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [productsExpanded]);

  function closeNavigation() {
    setProductsExpanded(false);
    setExpanded(false);
  }

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          closeNavigation();
          menuButton.current?.focus();
        }
      }}
    >
      <div className={styles.utility}>
        <div className="container-fluid">
          <span>Hyderabad, India</span>
          <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>
        </div>
      </div>

      <div className={`container-fluid ${styles.bar}`}>
        <Link href="/" className={styles.brand} onClick={closeNavigation}>
          <Image
            src="/KFT-Logo.png"
            alt=""
            width={72}
            height={48}
            className={styles.mark}
          />
          <span>
            <strong>Kapil Future Tech</strong>
            <span className={styles.tagline}>Aerospace &amp; Drone Avionics</span>
          </span>
        </Link>

        <button
          type="button"
          className={styles.toggle}
          ref={menuButton}
          aria-controls="main-navigation"
          aria-expanded={expanded}
          onClick={() => {
            setProductsExpanded(false);
            setExpanded(!expanded);
          }}
        >
          <span aria-hidden="true">{expanded ? "×" : "☰"}</span>
          <span className="sr-only">{expanded ? "Close menu" : "Open menu"}</span>
        </button>

        <nav
          id="main-navigation"
          className={styles.navigation}
          data-expanded={expanded}
          aria-label="Main navigation"
        >
          <ul className={styles.links}>
            {links.map((item) => {
              const { label } = item;
              if ("categories" in item) {
                return (
                  <li
                    key={label}
                    ref={productsItem}
                    className={styles.products}
                    onBlur={(event) => {
                      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                        setProductsExpanded(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape" && productsExpanded) {
                        event.stopPropagation();
                        setProductsExpanded(false);
                        productsButton.current?.focus();
                      }
                    }}
                  >
                    <button
                      type="button"
                      ref={productsButton}
                      className={`${styles.productsButton} ${pathname.startsWith("/products/") ? styles.active : ""}`}
                      aria-controls="product-navigation"
                      aria-expanded={productsExpanded}
                      onClick={() => setProductsExpanded(!productsExpanded)}
                    >
                      {label} <span aria-hidden="true">▾</span>
                    </button>
                    <ul id="product-navigation" className={styles.productLinks} hidden={!productsExpanded}>
                      {item.categories.map((category) => (
                        <li key={category.href}>
                          <Link href={category.href} onClick={closeNavigation}>{category.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }

              const { href } = item;
              const current = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    scroll={href !== "/about-us"}
                    className={current ? styles.active : undefined}
                    aria-current={current ? "page" : undefined}
                    onClick={closeNavigation}
                    onNavigate={(event) => {
                      if (href !== "/about-us") return;

                      const section = document.getElementById("reliability");
                      if (!section) return;

                      event.preventDefault();
                      if (!current) window.history.pushState(null, "", href);
                      section.scrollIntoView();
                    }}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={styles.actions}>
            <a href="https://dronekits.in" className={styles.partner} onClick={closeNavigation}>
              DroneKits <span aria-hidden="true">↗</span>
            </a>
            <Link href="/#contact" className={styles.demo} onClick={closeNavigation}>
              Request Demo
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
