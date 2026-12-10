type ViewDocumentLinkProps = {
  iconBefore: string;
  href: string;
  label: string;
  iconAfter: string;
};

function ViewDocumentLink({ href, label, iconBefore, iconAfter }: ViewDocumentLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-[1rem] font-regular focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
    >
      <span aria-hidden="true" className="material-symbols-sharp" style={{fontSize: '1rem'}}>
        {iconBefore}
      </span>
      <span className="underline underline-offset-4">{label}</span>
      <span aria-hidden="true" className="material-symbols-sharp" style={{fontSize: '1rem'}}>
        {iconAfter}
      </span>
    </a>
  );
}

export default ViewDocumentLink;
