import { Link } from "react-router-dom";
import { Globe, Mail, Rss, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { APP_NAME, FOOTER_LINKS, NAV_CATEGORIES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link to="/" className="text-3xl font-serif font-bold text-white">
              {APP_NAME}
            </Link>
            <div className="mt-8 max-w-sm">
              <h3 className="text-lg font-semibold text-white">New here?</h3>
              <p className="mt-2 text-sm text-footer-muted">
                Subscribe to our newsletter to get updates on our latest offers!
              </p>
              <form
                className="mt-4 flex flex-col gap-3 sm:flex-row"
                onSubmit={(event) => event.preventDefault()}
              >
                <Input
                  type="email"
                  placeholder="Email address"
                  className="border-white/20 bg-white text-foreground"
                />
                <Button className="bg-brand text-white hover:bg-brand/90">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="font-semibold text-white">Categories</h4>
              <ul className="mt-4 space-y-2 text-sm text-footer-muted">
                {NAV_CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <Link
                      to={`/category/${category.slug}`}
                      className="hover:text-white"
                    >
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-footer-muted">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link}>
                    <span className="cursor-default hover:text-white">{link}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-footer-muted">
                {FOOTER_LINKS.support.map((link) => (
                  <li key={link}>
                    <span className="cursor-default hover:text-white">{link}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Follow us</h4>
              <div className="mt-4 flex flex-col gap-3">
                {[Share2, Globe, Mail, Rss].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    aria-label="Social link"
                    className="inline-flex size-9 items-center justify-center rounded-md border border-white/20 text-footer-muted hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
