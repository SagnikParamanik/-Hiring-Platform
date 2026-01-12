export default function Footer() {
  return (
    <footer className="border-t border-slate-800/50 py-16 md:py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">TalentFlow</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              The future of intelligent hiring. Matching talent with opportunity at scale.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors text-sm">Twitter</a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors text-sm">LinkedIn</a>
              <a href="#" className="text-slate-500 hover:text-blue-400 transition-colors text-sm">GitHub</a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Product</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">Features</a></li>
              <li><a href="#" className="hover:text-blue-400">Pricing</a></li>
              <li><a href="#" className="hover:text-blue-400">Security</a></li>
              <li><a href="#" className="hover:text-blue-400">API Docs</a></li>
              <li><a href="#" className="hover:text-blue-400">Integrations</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400">Press Kit</a></li>
              <li><a href="#" className="hover:text-blue-400">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400">Case Studies</a></li>
              <li><a href="#" className="hover:text-blue-400">Webinars</a></li>
              <li><a href="#" className="hover:text-blue-400">Guides</a></li>
              <li><a href="#" className="hover:text-blue-400">ROI Calculator</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">GDPR Compliance</a></li>
              <li><a href="#" className="hover:text-blue-400">SOC 2 Certified</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="glass-light p-6 md:p-8 rounded-xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Stay Updated</h3>
              <p className="text-sm text-slate-400">
                Get hiring tips, industry insights, and TalentFlow updates.
              </p>
            </div>
            <form className="flex gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-slate-500 text-sm">
              © 2024 TalentFlow. All rights reserved.
            </p>
            <p className="text-slate-600 text-xs mt-2">
              Made with ❤️ by recruitment experts
            </p>
          </div>
          <div className="flex gap-4 text-slate-500 text-xs flex-wrap justify-center">
            <span>🌍 Global Platform</span>
            <span>•</span>
            <span>🔒 Enterprise Security</span>
            <span>•</span>
            <span>⚡ 24/7 Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
