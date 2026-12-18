import { useState } from 'react'
import { ArrowUpRight, Globe, Layers, Mail, Play, ShieldCheck, Sparkles, Target, Zap } from 'lucide-react'

const PURCHASE_URL = 'https://gumroad.com/l/llmsmith-aeo-pro-founder-kit'

export default function App() {
  const [email, setEmail] = useState('')
  const [contactOpen, setContactOpen] = useState(false)
  const [contactMsg, setContactMsg] = useState('')
  const [contactSent, setContactSent] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">LLMSmith</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                  {link.name}
                </a>
              ))}
              <a href={PURCHASE_URL} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium transition-colors">
                Buy Now — $19
              </a>
            </div>
            <button
              className="md:hidden p-2 text-slate-400 hover:text-white"
              onClick={() => setContactOpen(!contactOpen)}
              aria-label="Menu"
            >
              <Mail className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              AI-native · No build step required
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
              Ship AI features <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-fuchsia-500">10× faster</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Production-tested prompt templates, structured JSON extraction recipes, and <span className="text-white font-medium">`llms.txt`</span> boilerplates that make ChatGPT, Claude, Perplexity, and AI search engines actually cite your product.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PURCHASE_URL}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-900/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get the AEO Pro Founder Kit — $19 <ArrowUpRight className="w-5 h-5" />
              </a>
              <button
                className="w-full sm:w-auto px-8 py-4 border border-white/10 hover:border-white/30 rounded-xl text-lg font-medium text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                onClick={() => setContactOpen(true)}
              >
                <Play className="w-5 h-5" /> View Demo
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border border-white/5 rounded-2xl p-8 bg-white/5">
            <div>
              <div className="text-3xl font-bold text-purple-400">50+</div>
              <div className="text-sm text-slate-400 mt-1">Production prompts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">85+</div>
              <div className="text-sm text-slate-400 mt-1">AI directories indexed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">5</div>
              <div className="text-sm text-slate-400 mt-1">Industry templates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">$19</div>
              <div className="text-sm text-slate-400 mt-1">Lifetime access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Everything you need to win at AI search</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Ready-to-copy templates and battle-tested patterns for founders and developers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'llms.txt Boilerplates',
                desc: 'Industry-specific `llms.txt` templates for SaaS, dev tools, agencies, and e-commerce. Paste and ship.',
                icon: <Layers className="w-6 h-6 text-purple-400" />,
              },
              {
                title: 'Production Prompt Library',
                desc: '50+ system prompts tested in production for code generation, copywriting, extraction, and sentiment analysis.',
                icon: <Target className="w-6 h-6 text-pink-500" />,
              },
              {
                title: 'AI Directory Database',
                desc: '85+ curated AI directories with submission links, domain ratings, and approval timelines.',
                icon: <Globe className="w-6 h-6 text-fuchsia-500" />,
              },
            ].map((f, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 hover:border-purple-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, honest pricing</h2>
            <p className="text-slate-400">One payment. Lifetime access to all templates and future updates.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <div className="relative w-full md:w-96 rounded-3xl border-2 border-purple-500 bg-gradient-to-b from-purple-900/30 to-purple-900/10 p-8 text-center shadow-2xl shadow-purple-900/20">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 border border-purple-300 text-xs font-bold text-purple-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Best Value
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">AEO Pro Founder Kit</h3>
              <div className="text-4xl font-bold text-white mb-6">$19<span className="text-xl font-normal text-slate-400">one-time</span></div>
              <ul className="text-left space-y-4 mb-8 mx-auto max-w-xs">
                <li className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> Lifetime access
                </li>
                <li className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> All future updates
                </li>
                <li className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> 85+ AI directories
                </li>
                <li className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> 5 industry templates
                </li>
                <li className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> Instant download
                </li>
              </ul>
              <a
                href={PURCHASE_URL}
                className="block w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-2xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-purple-900/50"
              >
                Buy Now — $19 <ArrowUpRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: 'What exactly do I get?',
                a: 'Instant download of the AEO Pro Founder Kit: 50+ production prompts, 5 industry `llms.txt` templates, an 85+ AI directory database, an auto-generator script, and AEO playbook guides.',
              },
              {
                q: 'How do I pay if I\'m in Morocco?',
                a: 'Checkout is handled by Gumroad. Gumroad supports direct bank payouts to Morocco in MAD, so you can purchase safely from anywhere.',
              },
              {
                q: 'Do I need coding skills?',
                a: 'No. Everything is copy-paste ready. If you can edit a text file and upload it to your website root, you can use this kit.',
              },
              {
                q: 'Is there a refund policy?',
                a: 'All sales are final because this is a downloadable digital product. Contact us before purchasing if you have questions.',
              },
            ].map(({ q, a }, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <button className="w-full flex items-center justify-between text-lg font-medium text-white hover:text-purple-400 transition-colors">
                  {q}
                </button>
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer className="py-16 px-4 border-t border-white/5 bg-slate-950/90">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">LLMSmith</span>
              </div>
              <p className="text-slate-400 text-sm">Production AI agent workflows & prompt kits for indie founders and developers.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="text-sm text-slate-400 mb-2">hello@llmsmith.dev</p>
              <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors" onClick={() => setContactOpen(true)}>
                Send us a message
              </button>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2026 LLMSmith. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="https://x.com" className="text-slate-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://github.com/Y-B15" className="text-slate-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com" className="text-slate-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
            <button
              className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setContactOpen(false)}
              aria-label="Close"
            >
              <span className="text-slate-400">✕</span>
            </button>
            <h3 className="text-xl font-bold text-white mb-2">Get in touch</h3>
            <p className="text-sm text-slate-400 mb-6">Questions about the kit? Drop us a line and we'll reply within 24 hours.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setContactMsg('')
                setContactSent(true)
                setTimeout(() => { setContactSent(false); setContactOpen(false) }, 3000)
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Email address</label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-purple-500 text-white placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="What would you like to know?"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 bg-white/5 focus:outline-none focus:border-purple-500 text-white placeholder-slate-500"
                />
              </div>
              <button
                type="submit"
                disabled={contactSent}
                className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium disabled:opacity-50 transition-colors"
              >
                {contactSent ? 'Message Sent ✓' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
