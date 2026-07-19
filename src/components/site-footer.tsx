type SiteFooterProps = {
  copyright: string;
  note: string;
};

export function SiteFooter({ copyright, note }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="page-container site-footer__inner">
        <span>{copyright}</span>
        <span>{note}</span>
      </div>
    </footer>
  );
}
