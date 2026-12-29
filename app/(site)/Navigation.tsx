'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  const inProjects =
    pathname === '/projects' || pathname.startsWith('/projects/');

  return (
    <div className='flex gap-6 font-medium sm:gap-8'>
      <Link href='/' aria-current={pathname === '/' ? 'page' : undefined}>
        About
      </Link>
      <Link
        href='/projects'
        aria-current={
          pathname === '/projects'
            ? 'page'
            : inProjects
              ? 'location'
              : undefined
        }
      >
        Projects
      </Link>
    </div>
  );
}
