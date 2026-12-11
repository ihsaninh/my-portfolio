interface PageBannerProps {
  title: string;
  children?: React.ReactNode;
}

export default function PageBanner({
  title,
  children,
}: Readonly<PageBannerProps>) {
  return (
    <div className="surface">
      <div className="page pt-[clamp(2rem,5vw,4.5rem)] pb-[clamp(2.5rem,6vw,5.5rem)]">
        <h1 className="max-w-[18em] text-[clamp(2.125rem,5vw,4.5rem)] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance">
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
