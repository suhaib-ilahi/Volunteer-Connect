import { Link, useLocation } from "wouter";
import { Button } from "../components/ui/button.tsx";
import { ThemeToggle } from "./theme-toggle";
import { Heart, LogOutIcon, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/useAuth.tsx";
import { signoutUser } from "../../server/auth";
export function Header() {
  const {userLoggedIn} = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/events", label: "Events" },
    { path: "/volunteer-dashboard", label: "Dashboard" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-2 py-1 rounded-md" data-testid="link-home">
          <Heart className="h-6 w-6 text-primary fill-primary" />
          <span className="text-xl from:text-white dark:to-text-black font-bold bg-linear-to-r  to-chart-2 bg-clip-text">
            VolunteerConnect
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              data-testid={`link-${item.label.toLowerCase()}`}
            >
              <Button
                variant="ghost"
                className={isActive(item.path) ? "bg-accent" : ""}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
         {userLoggedIn ? <>
          <Link href="/login" className="hidden md:inline-block">
            <Button variant="outline" data-testid="button-login">
              Login
            </Button>
          </Link>

          <Link href="/signup" className="hidden md:inline-block">
            <Button data-testid="button-signup">Join Now</Button>
          </Link>
           </>
          : <Link href="/login"  className="hidden md:inline-block">
            <Button onClick={() => {signoutUser()}} data-testid="button-logout">Logout<LogOutIcon/></Button>
          </Link> }

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${isActive(item.path) ? "bg-accent" : ""}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            <Link href="/login">
              <Button variant="outline" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="w-full" onClick={() => setMobileMenuOpen(false)}>
                Join Now
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
