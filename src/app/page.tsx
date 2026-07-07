import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import { CheckCircle2, Droplet, Flame, Phone, ShieldCheck, Wrench } from "lucide-react";

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-blue-50/50 -z-10" />
        <div className="container mx-auto px-4 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
              </span>
              <span>Available 24/7 for Emergencies</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Brisbane's Most Trusted <span className="text-blue-600">Plumbing Experts</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0">
              From leaky taps to major pipe bursts, our licensed and insured team provides fast, reliable, and upfront pricing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 shadow-lg text-lg h-14">
                <Phone className="mr-2 h-5 w-5" /> Call (07) 1234 5678
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 h-14 text-lg border-2 border-slate-200 hover:bg-slate-50 text-slate-900">
                Book Online
              </Button>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-6 pt-6 text-sm font-medium text-slate-500">
              <div className="flex items-center"><ShieldCheck className="h-5 w-5 text-green-500 mr-2"/> Fully Licensed</div>
              <div className="flex items-center"><CheckCircle2 className="h-5 w-5 text-green-500 mr-2"/> Upfront Pricing</div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative mx-auto">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative border-8 border-white bg-slate-200">
              {/* Using a placeholder since we don't have real images yet */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Wrench className="h-32 w-32 text-slate-400 opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent mix-blend-multiply" />
              </div>
            </div>
            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center space-x-4 border border-slate-100 animate-in slide-in-from-bottom-10 fade-in duration-1000">
              <div className="bg-yellow-100 p-2 rounded-full">
                <span className="text-2xl">⭐</span>
              </div>
              <div>
                <div className="font-bold text-slate-900">4.9/5 Rating</div>
                <div className="text-xs text-slate-500">Based on 300+ reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Plumbing Services</h2>
            <p className="text-slate-600">We handle everything from minor repairs to major installations with professionalism and care.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Emergency Repairs", desc: "Available 24/7 for burst pipes, severe leaks, and overflowing toilets.", icon: Phone, color: "text-red-500", bg: "bg-red-50" },
              { title: "Hot Water Systems", desc: "Installation, repair, and maintenance for gas, electric, and solar hot water.", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
              { title: "Blocked Drains", desc: "Advanced CCTV drain cameras and high-pressure water jetting to clear blockages fast.", icon: Droplet, color: "text-blue-500", bg: "bg-blue-50" },
            ].map((service, i) => (
              <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className={`w-14 h-14 ${service.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <service.icon className={`h-7 w-7 ${service.color}`} />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6">{service.desc}</p>
                  <Button variant="link" className="px-0 text-blue-600 hover:text-blue-800">Learn more &rarr;</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent" />
        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 max-w-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">Need a Plumber Right Now?</h2>
            <p className="text-blue-100 text-lg mb-8">
              Don't let a small leak turn into a major disaster. Contact us today for a free, no-obligation quote or emergency assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="bg-white/10 rounded-xl p-4 border border-white/20 backdrop-blur-sm">
                <div className="text-blue-100 text-sm mb-1">Call Us 24/7</div>
                <div className="font-bold text-2xl">(07) 1234 5678</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 border border-white/20 backdrop-blur-sm">
                <div className="text-blue-100 text-sm mb-1">Email Us</div>
                <div className="font-bold text-xl">info@example.com</div>
              </div>
            </div>
          </div>
          <div className="w-full max-w-md">
            <Card className="border-0 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-slate-900">Request a Call Back</CardTitle>
                <CardDescription>Fill out your details and we'll call you within 15 minutes.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Input placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <Input placeholder="Phone Number" type="tel" />
                </div>
                <div className="space-y-2">
                  <Input placeholder="Describe your issue..." />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-lg rounded-lg mt-2">
                  Get a Free Quote
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
