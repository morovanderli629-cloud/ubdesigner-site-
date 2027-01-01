interface UbLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const HEIGHT_CLASS = {
  sm: 'h-[40px]',
  md: 'h-[37px] sm:h-[41px] md:h-[45px]',
  lg: 'h-[53px] sm:h-[62px]',
};

export function UbLogo({
  size = 'md',
  className = '',
}: UbLogoProps) {
  return (
    <img
      src="/assets/ub-designer-purple-transparent.png"
      alt="UB Designer"
      width={2149}
      height={589}
      decoding="async"
      className={`${HEIGHT_CLASS[size]} w-auto max-w-full object-contain object-left select-none ${className}`}
    />
  );
}
