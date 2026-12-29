import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Navigation from './Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Charlie Ylijoki | Software Engineer',
    template: '%s | Charlie Ylijoki',
  },
  description:
    'Frontend and full-stack development, career experience, and personal projects by Charlie Ylijoki.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang='en'
      className='min-h-screen bg-gradient-to-b from-dark to-darkblue'
    >
      <body
        className={`${inter.className} flex min-h-screen flex-col text-light`}
      >
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-dark focus:p-3'
        >
          Skip to content
        </a>
        <header className='sticky top-0 z-40 border-b border-white/10 bg-dark'>
          <nav
            aria-label='Main'
            className='mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:h-20 sm:px-8'
          >
            <Link
              href='/'
              aria-label='Charlie Ylijoki home'
              className='relative size-12 overflow-hidden sm:size-14'
            >
              <Image
                src='/logo.png'
                alt=''
                width={132}
                height={110}
                className='absolute left-1/2 top-1/2 w-[112px] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[132px]'
              />
            </Link>
            <Navigation />
          </nav>
        </header>
        <main
          id='main'
          tabIndex={-1}
          className='mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 md:py-16'
        >
          {children}
        </main>
        <footer className='border-t border-white/10'>
          <div className='mx-auto max-w-5xl px-5 py-10 sm:px-8'>
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <h2 className='text-2xl font-bold tracking-tight text-white sm:text-3xl'>
                Get in touch
              </h2>
              <div className='flex flex-wrap gap-6'>
                <Link
                  href='https://www.linkedin.com/in/charles-ylijoki/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 py-3 font-medium hover:text-teal'
                >
                  <FaLinkedin size={20} aria-hidden='true' />
                  LinkedIn
                </Link>
                <Link
                  href='https://github.com/ylijokic'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-2 py-3 font-medium hover:text-teal'
                >
                  <FaGithub size={20} aria-hidden='true' />
                  GitHub
                </Link>
              </div>
            </div>
            <p className='mt-6 border-t border-white/10 pt-6 text-sm text-light'>
              Built by Charlie Ylijoki with Next.js and Sanity.io © 2027
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
