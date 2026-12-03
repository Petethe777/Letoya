interface LetoyaLogoProps {
  className?: string;
}

export function LetoyaLogo({className = ''}: LetoyaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      {/* Small handcrafted rose mark before the name */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-[21px] h-[21px] shrink-0 -mt-0.5"
      >
        {/* Outer rose petals */}
        <path
          d="M12 4.2C9.5 4.2 7.2 5.9 6.6 8.3C5.8 11.4 7.7 14.8 12 15.6C16.3 14.8 18.2 11.4 17.4 8.3C16.8 5.9 14.5 4.2 12 4.2Z"
          fill="#E11D48"
        />
        {/* Side petal folds */}
        <path
          d="M7.1 8.1C8.3 6.3 10.6 5.5 12.6 6.2C14.7 6.9 15.8 8.9 15.1 10.9C14.4 12.9 12.1 13.9 10.1 13.1C8.6 12.5 7.9 10.9 8.4 9.4C8.9 8.1 10.4 7.4 11.7 7.9C12.7 8.3 13.2 9.4 12.8 10.3C12.4 11.1 11.4 11.4 10.7 10.9"
          stroke="#050505"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M16.9 8.2C15.9 6.6 14 5.5 12 5.5"
          stroke="#FB7185"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Stem & tiny leaves */}
        <path
          d="M12 15.5V21"
          stroke="#E11D48"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 18.4C10.1 18.4 8.6 17.5 8 16.2C9.7 16 11.2 16.8 12 18.4Z"
          fill="#E11D48"
        />
        <path
          d="M12 19.3C13.9 19.3 15.4 18.4 16 17.1C14.3 16.9 12.8 17.7 12 19.3Z"
          fill="#FB7185"
        />
      </svg>

      {/* Wordmark with red curvy underline beneath "Letoya" */}
      <span className="relative inline-flex flex-col items-stretch leading-none pb-1.5">
        <span className="font-serif text-2xl font-semibold tracking-tight text-white leading-none">
          Letoya
        </span>
        <svg
          viewBox="0 0 88 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="absolute left-0 right-0 -bottom-0.5 w-full h-[8px]"
        >
          <path
            d="M1.5 6.2C15 1.8 31 8.8 46.5 4.4C60.5 0.6 74.5 7.2 86.5 2.8"
            stroke="#E11D48"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </span>
  );
}
