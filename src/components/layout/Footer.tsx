import { Link } from 'react-router-dom';
import { Twitter, MessageCircle } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Properties', path: '/properties' },
    { label: 'Meet Anna', path: '/meet-anna' },
    { label: 'Join Us', path: '/join' },
  ],
  legal: [
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Risk Disclosure', path: '/risk' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-electric-lime flex items-center justify-center">
                <span className="text-canvas font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold tracking-tight">SLYCE</span>
            </div>
            <p className="text-grey-400 text-sm mb-4">
              Go Fractional or Go Full.
            </p>
            <div className="flex gap-4">
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-grey-400 hover:text-electric-lime transition-colors"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-grey-400 hover:text-electric-lime transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-grey-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-grey-400 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-grey-400 text-sm mb-4">
              Get early access to new properties.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-canvas border border-white/20 px-4 py-2 text-sm text-white placeholder:text-grey-400 focus:outline-none focus:border-electric-lime flex-1"
              />
              <button className="bg-electric-lime text-canvas px-4 py-2 text-sm font-semibold">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-grey-400 text-xs text-center">
            Slyce is a technology platform facilitating fractional real estate investment. 
            All investments carry risk. Past performance is not indicative of future results. 
            © {new Date().getFullYear()} Slyce. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
