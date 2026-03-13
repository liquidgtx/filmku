export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-6 mt-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-sm text-muted-foreground">
        <div>
          <p>© {new Date().getFullYear()} MyKisah Drama. All rights reserved.</p>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
