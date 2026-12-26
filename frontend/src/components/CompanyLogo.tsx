/** The company picture, or its initials when it has none. */
const CompanyLogo = ({ src, name, className = 'h-10 w-10' }: { src?: string; name?: string; className?: string }) =>
  src ? (
    <img src={src} alt="" className={`${className} rounded-full object-cover shadow-md`} />
  ) : (
    <span aria-hidden="true" className={`${className} flex shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white shadow-md`}>
      {(name ?? '?').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
    </span>
  );

export default CompanyLogo;
