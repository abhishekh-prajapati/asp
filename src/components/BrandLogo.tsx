interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-auto' }: BrandLogoProps) {
  return (
    <img
      src="/logo.png?v=2"
      alt="ASP logo"
      className={`block select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
