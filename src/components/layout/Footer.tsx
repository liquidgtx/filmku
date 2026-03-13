export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-6 mt-10">
      <div className="container flex flex-col items-center justify-center gap-1 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Dramix. All rights reserved.</p>
        <p className="text-xs">Made with ❤️ by ediology</p>
      </div>
    </footer>
  );
}
