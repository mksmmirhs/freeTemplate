import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Wrench } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Wrench className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-xl tracking-tight text-slate-900">Brisbane Plumbers</span>
        </Link>
        
        <div className="hidden md:flex space-x-8">
          <Link href="#services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Services</Link>
          <Link href="#about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About Us</Link>
          <Link href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Reviews</Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">24/7 Emergency</span>
            <a href="tel:0712345678" className="text-sm font-bold text-slate-900 hover:text-blue-600">(07) 1234 5678</a>
          </div>
          <Link href="#contact" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 h-9 shadow-md hover:shadow-lg transition-all text-sm font-medium">
            Get a Quote
          </Link>
        </div>
      </div>
    </nav>
  );
}
