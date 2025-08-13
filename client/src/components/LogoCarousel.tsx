export default function LogoCarousel() {
  const logos = [
    {
      id: 1,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0L2 6v12l10 6 10-6V6zm0 2.31L19.95 7v10L12 21.69 4.05 17V7z"/>
        </svg>
      )
    },
    {
      id: 2,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"/>
          <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6z"/>
        </svg>
      )
    },
    {
      id: 3,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L22 22H2z"/>
        </svg>
      )
    },
    {
      id: 4,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11 2h2v20h-2z M2 11h20v2H2z"/>
        </svg>
      )
    },
    {
      id: 5,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 4a8 8 0 00-8 8h2a6 6 0 116 6v2a8 8 0 000-16z"/>
        </svg>
      )
    },
    {
      id: 6,
      svg: (
        <svg className="h-full w-auto" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 4h16v2H4zm0 6h16v2H4zm0 6h16v2H4z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="mt-12 w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_15%,_black_85%,transparent_100%)]" data-testid="logo-carousel">
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 animate-infinite-scroll">
        {logos.map((logo) => (
          <li key={logo.id} className="h-10 text-gray-400">
            {logo.svg}
          </li>
        ))}
      </ul>
      <ul aria-hidden="true" className="flex items-center justify-center md:justify-start [&_li]:mx-8 animate-infinite-scroll">
        {logos.map((logo) => (
          <li key={`${logo.id}-duplicate`} className="h-10 text-gray-400">
            {logo.svg}
          </li>
        ))}
      </ul>
    </div>
  );
}
