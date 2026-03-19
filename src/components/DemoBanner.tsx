export default function DemoBanner() {
  return (
    <div className="bg-gray-900 text-white text-center text-sm py-2 px-4">
      <span className="font-medium">Demo Store</span> — This is a fictional e-commerce demo built by{" "}
      <a href="https://smve.cloud" className="underline hover:text-gray-300" target="_blank" rel="noopener noreferrer">
        SMVE Web Dev
      </a>
      . No real products or transactions.
    </div>
  );
}
