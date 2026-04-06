import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="container px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Shield className="h-5 w-5 text-primary" />
        <span className="text-sm font-semibold text-foreground">NFCC</span>
      </div>
      <p className="text-xs text-muted-foreground font-mono">
        &copy; {new Date().getFullYear()} Nurul Fikri Cybersecurity Community. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
