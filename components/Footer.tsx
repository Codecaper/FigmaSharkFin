import { Button } from "./ui/button";
import { Mail, Instagram, Shield, FileText, Heart } from "lucide-react";
import { AnimatedLogo } from "./AnimatedLogo";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AnimatedLogo size="md" />
              <div className="font-bold text-xl">ATROYOUNCE</div>
            </div>
            <p className="text-slate-300 text-sm">
              Redefining jewelry as wearable wealth. Investment-grade pure metals crafted for those who value both art and asset.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" className="bg-[var(--metal-gold)]/20 border-[var(--metal-gold)]/50 text-white hover:bg-[var(--metal-gold)] hover:text-black hover:border-[var(--metal-gold)] transition-colors duration-300 hover:shadow-lg backdrop-blur-sm">
                <Instagram className="w-4 h-4 mr-2" />
                Follow
              </Button>
              <Button variant="outline" size="sm" className="bg-[var(--metal-gold-light)]/20 border-[var(--metal-gold-light)]/50 text-white hover:bg-[var(--metal-gold-light)] hover:text-black hover:border-[var(--metal-gold-light)] transition-colors duration-300 hover:shadow-lg backdrop-blur-sm">
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h3 className="font-semibold">Collections</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <div>SharkFin Collection</div>
              <div className="flex items-center gap-2">
                <span>Cride Collection</span>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Coming Soon</span>
              </div>
              <div>Limited Editions</div>
              <div>Investment Catalog</div>
            </div>
          </div>

          {/* Investment Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Investment</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <div>Pure Metal Markets</div>
              <div>Buyback Guarantee</div>
              <div>Asset Certification</div>
              <div>Investment Guide</div>
            </div>
          </div>

          {/* Support & Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <div className="space-y-2 text-sm text-slate-300">
              <div>Size Guide</div>
              <div>Care Instructions</div>
              <div>Professional Installation</div>
              <div>Customer Support</div>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer Section */}
        <div className="mt-12 mb-8">
          <div className="bg-gradient-to-r from-[var(--metal-gold)]/10 to-[var(--metal-gold-light)]/10 border border-[var(--metal-gold)]/20 rounded-lg p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[var(--metal-gold)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-[var(--metal-gold)]"></div>
              </div>
              <div className="space-y-2">
                <h4 className="text-[var(--metal-gold)] font-medium">Prototype Collection Preview</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  This landing page showcases concept designs for our upcoming SharkFin Collection. Product details, specifications, and pricing are preliminary and subject to refinement based on community feedback. All pricing displayed is an approximation and will be updated accordingly once the product page is fully developed. Your votes, ratings, and participation help us perfect every aspect of the final pieces before production.
                </p>
                <p className="text-slate-400 text-xs">
                  Join our community of collectors in shaping the future of investment-grade jewelry.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-400">
              © 2025 ATROYOUNCE. All rights reserved. Investment-grade jewelry for the discerning collector.
            </div>
            
            <div className="flex gap-6 text-sm">
              <button 
                onClick={() => console.log("Privacy Policy clicked - modal system removed")}
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <Shield className="w-3 h-3" />
                Privacy Policy
              </button>
              
              <button 
                onClick={() => console.log("Terms of Use clicked - modal system removed")}
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
              >
                <FileText className="w-3 h-3" />
                Terms of Use
              </button>
              
              <button className="text-slate-400 hover:text-white transition-colors flex items-center gap-1">
                <Heart className="w-3 h-3" />
                Made with purpose
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}