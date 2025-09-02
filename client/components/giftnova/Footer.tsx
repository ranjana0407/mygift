export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/40">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-fuchsia-400 grid place-items-center text-white font-bold">G</div>
            <span className="font-extrabold text-lg">GiftNova</span>
          </div>
          <p className="text-muted-foreground">Elegant gifts delivered fast. Flowers, cakes, personalized keepsakes and more.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Company</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li>About</li>
            <li>Careers</li>
            <li>Help & FAQ</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Policies</h4>
          <ul className="space-y-1 text-muted-foreground">
            <li>Privacy</li>
            <li>Terms</li>
            <li>Return Policy</li>
          </ul>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} GiftNova</div>
    </footer>
  );
}
