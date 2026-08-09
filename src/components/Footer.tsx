export function Footer() {
  return (
    <footer className="bg-bg-deep border-t border-muted/10 py-10 text-muted text-xs">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Copyright */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold inline-block" />
          <span className="font-body text-muted">
            © 2026 Fly To Study. All rights reserved.
          </span>
        </div>

        {/* Right Office Locations */}
        <div className="font-body text-muted tracking-wide">
          Hyderabad · Bengaluru · Delhi NCR
        </div>

      </div>
    </footer>
  );
}
