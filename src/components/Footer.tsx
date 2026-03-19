export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>Lume — Demo Store by <a href="https://smve.cloud" className="underline hover:text-gray-700" target="_blank" rel="noopener noreferrer">SMVE Web Dev</a></p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & Stripe</p>
        </div>
      </div>
    </footer>
  );
}
