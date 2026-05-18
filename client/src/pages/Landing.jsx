import { Link } from 'react-router-dom';
import { Leaf, Wallet, Shield, GraduationCap, TrendingUp, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const features = [
  { icon: Wallet, title: 'Track your money', desc: 'Record income and expenses in Kwacha. See where your money goes each month.' },
  { icon: TrendingUp, title: 'Grow your savings', desc: 'Set budgets and savings goals with simple progress bars you can understand.' },
  { icon: Shield, title: 'Stay safe from scams', desc: 'Paste suspicious messages and get plain-language advice before you send money.' },
  { icon: GraduationCap, title: 'Learn as you go', desc: 'Short lessons on budgeting, business, and investing — written for beginners.' },
];

const steps = [
  { n: '1', title: 'Create your free account', desc: 'Sign up with your email in under a minute.' },
  { n: '2', title: 'Add income & expenses', desc: 'Start tracking what you earn and spend.' },
  { n: '3', title: 'Set goals & learn', desc: 'Use tools to save more and explore business ideas.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-600/20 px-4 py-1 text-sm text-green-300">
            <Leaf className="h-4 w-4" />
            Built for Zambia
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Grow your Kwacha,<br />one step at a time
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            KwachaGrow helps you track money, avoid scams, and discover ways to earn more — with tools that speak your language.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="gap-2">
                Start for free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                I have an account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-navy">Everything you need to manage money</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-500">
          Simple tools designed for everyday Zambians — no finance degree required.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title}>
              <CardContent className="pt-6">
                <div className="rounded-lg bg-green-100 p-3 w-fit text-green-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm text-slate-500">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bg-white border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold text-navy">How it works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-lg font-bold text-white">
                  {s.n}
                </div>
                <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-600">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to take control of your money?</h2>
          <p className="mt-3 text-green-100">Join KwachaGrow today — it&apos;s free to start.</p>
          <Link to="/register" className="mt-8 inline-block">
            <Button size="lg" variant="outline" className="border-white bg-white text-green-700 hover:bg-green-50">
              Create your account
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} KwachaGrow. Grow smart, stay safe.
      </footer>
    </div>
  );
}
