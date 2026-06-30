import { Globe, Share2, MessageSquareShare, Link, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing', 'How It Works', 'Comparison', 'Changelog'],
  Business: ['Kirana Stores', 'Medical Shops', 'Hardware Stores', 'Distributors', 'Wholesalers'],
  Company: ['About Us', 'Contact', 'Blog', 'Careers', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Refund Policy', 'GST Policy'],
}

export function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img
                src="/logo.png"
                alt="MyHisaabKitab"
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-2">Business Software</p>
            <p className="text-[#FF8A00] font-semibold text-sm italic mb-5">Apni Dukaan. Pura Hisaab.</p>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <a href="mailto:support@myhisabkitab.in" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={14} /> support@myhisabkitab.in
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} /> +91 99999 99999
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> India 🇮🇳
              </span>
            </div>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, Share2, MessageSquareShare, Link].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#FF8A00] transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4 text-sm">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© 2024 MyHisaabKitab. All rights reserved. Made with ❤️ in India 🇮🇳</p>
          <p>My Hisaab. <span className="text-[#FF8A00] font-semibold">Mera Control.</span> Mera Business.</p>
        </div>
      </div>
    </footer>
  )
}
