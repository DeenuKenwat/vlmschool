"use client";

import React from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

/**
 * Adapted for Vite + React Router DOM from official @skiper-ui/skiper40 registry install
 * (replaced `next/link` with `react-router-dom` Link, added `rel="noopener noreferrer"`,
 * and ensured `motion-reduce` disables pseudo-element transitions as well).
 */

const Skiper40 = () => {
  return (
    <section className="h-full snap-y snap-mandatory overflow-y-scroll">
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-5">
        <Link001 href="mailto:vlmenglishschool@gmail.com">vlmenglishschool@gmail.com</Link001>
        <Link002 href="mailto:vlmenglishschool@gmail.com">vlmenglishschool@gmail.com</Link002>
        <Link003 href="mailto:vlmenglishschool@gmail.com">vlmenglishschool@gmail.com</Link003>
        <Link004 href="mailto:vlmenglishschool@gmail.com">vlmenglishschool@gmail.com</Link004>
        <Link005 href="mailto:vlmenglishschool@gmail.com">vlmenglishschool@gmail.com</Link005>
      </div>
    </section>
  );
};

export { Link000, Link001, Link002, Link003, Link004, Link005, Skiper40 };

const Link000 = ({
  children,
  href,
  className,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
  onClick?: () => void;
}) => {
  const classes = cn(
    "group relative inline-flex items-center",
    "before:pointer-events-none before:absolute before:-bottom-0.5 before:left-0 before:h-[1.5px] before:w-full before:bg-current before:content-['']",
    "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none",
    "hover:before:origin-left hover:before:scale-x-100 focus-visible:before:origin-left focus-visible:before:scale-x-100",
    className,
  );

  if (/^(https?:|mailto:|tel:|#)/.test(href)) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
};

const Link001 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  const isExternal = /^https?:/.test(href);
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "group relative inline-flex items-center",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none",
        "hover:before:origin-left hover:before:scale-x-100",
        className,
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-[0.6em] translate-y-0.5 opacity-0 transition-all duration-300 motion-reduce:transition-none group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

const Link002 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-left before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none",
        "hover:before:origin-right hover:before:scale-x-100",
        className,
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-[0.6em] translate-y-0.5 opacity-0 transition-all duration-300 motion-reduce:transition-none group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

const Link003 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center",
        "before:pointer-events-none before:absolute before:left-0 before:top-[1.4em] before:h-[0.06em] before:w-full before:bg-current before:content-['']",
        "before:origin-center before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:before:transition-none",
        "hover:before:scale-x-100",
        className,
      )}
    >
      {children}
      <svg
        className="ml-[0.35em] size-[0.6em] translate-y-0.5 opacity-0 transition-all duration-300 motion-reduce:transition-none group-hover:translate-y-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

const Link004 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center px-2",
        "before:pointer-events-none before:absolute before:left-0 before:z-10 before:h-0 before:w-full before:origin-center before:scale-x-100 before:bg-white before:mix-blend-difference before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] before:content-[''] motion-reduce:before:transition-none md:before:bottom-0",
        "hover:before:h-[1.4em]",
        className,
      )}
    >
      {children}
      <svg
        className="z-0 ml-[0.5em] size-[0.6em] translate-y-0.5 opacity-0 transition-all duration-300 motion-reduce:transition-none group-hover:translate-y-0 group-hover:rotate-45 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

const Link005 = ({
  children,
  href,
  className,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) => {
  return (
    <a
      href={href}
      className={cn(
        "group relative inline-flex items-center px-2",
        "before:pointer-events-none before:absolute before:left-0 before:z-10 before:h-full before:w-full before:origin-left before:scale-x-0 before:bg-white before:mix-blend-difference before:transition-all before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)] before:content-[''] motion-reduce:before:transition-none md:before:top-0",
        "hover:before:scale-x-100",
        className,
      )}
    >
      {children}
      <svg
        className="z-0 ml-[0.5em] size-[0.6em] -translate-x-1 rotate-45 opacity-0 transition-all duration-300 motion-reduce:transition-none group-hover:translate-x-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
};

/**
 * Skiper 40 Animated Link — React
 * Inspired by and adapted from https://cursor.com/?from=home
 * License & Usage: Free to use and modify in personal and commercial projects (attribution required for free version).
 * Author: @gurvinder-singh02 | https://gxuri.me | https://x.com/gxuri__
 */
