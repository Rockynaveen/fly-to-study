import logoImg from '../assets/logo.png';

interface LogoProps {
  light?: boolean;
  className?: string;
}

export function Logo({ light = false, className }: LogoProps) {
  return (
    <div className="flex items-center h-full p-0 m-0">
      <div
        className={`inline-flex items-center justify-center transition-all h-full p-0 m-0 ${light ? 'bg-white p-1 rounded-xl shadow-md' : ''
          }`}
      >
        <img
          src={logoImg}
          alt="Fly To Study Logo"
          className={className || (light ? "h-12 sm:h-14 w-auto object-contain" : "h-20 sm:h-22 md:h-24 w-auto object-contain scale-125 origin-left")}
        />
      </div>
    </div>
  );
}

