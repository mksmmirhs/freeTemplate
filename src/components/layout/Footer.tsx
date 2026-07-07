export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4 flex items-center">
            <span className="text-blue-500 mr-2">Brisbane</span> Plumbers
          </h3>
          <p className="text-sm text-slate-400">
            Fast, reliable, and licensed plumbing services across the greater Brisbane area. Available 24/7 for emergencies.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Emergency Plumbing</li>
            <li>Hot Water Systems</li>
            <li>Blocked Drains</li>
            <li>Gas Fitting</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>123 Queen Street, Brisbane QLD 4000</li>
            <li>(07) 1234 5678</li>
            <li>info@brisbaneplumbers.example.com</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Service Areas</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Brisbane CBD</li>
            <li>Fortitude Valley</li>
            <li>South Brisbane</li>
            <li>Spring Hill</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Brisbane Plumbers. All rights reserved.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
