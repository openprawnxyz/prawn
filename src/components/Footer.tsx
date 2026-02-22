export default function Footer({ onOpenDocs, onOpenManifesto, onOpenSource }: { onOpenDocs?: () => void; onOpenManifesto?: () => void; onOpenSource?: () => void }) {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-end">
        <div>
          <h2 className="text-6xl font-display text-prawn leading-none">OPEN<br/>PRAWN</h2>
          <p className="font-mono text-sm mt-4 text-gray-400">
            © {new Date().getFullYear()} OpenPrawn Collective.<br/>
            No rights reserved. Copyleft.
          </p>
        </div>
        
        <div className="mt-8 md:mt-0 flex flex-col items-end gap-2">
          <button onClick={onOpenDocs} className="font-mono hover:text-prawn hover:underline cursor-pointer">Documentation</button>
          <button onClick={onOpenManifesto} className="font-mono hover:text-prawn hover:underline cursor-pointer">Manifesto</button>
          <button onClick={onOpenSource} className="font-mono hover:text-prawn hover:underline cursor-pointer">Source Code</button>
          <a href="https://x.com/openprawnxyz" target="_blank" rel="noopener noreferrer" className="font-mono hover:text-prawn hover:underline cursor-pointer">@openprawnxyz</a>
          <div className="mt-4 text-xs font-mono text-gray-600">
            Pinch the future.
          </div>
        </div>
      </div>
    </footer>
  );
}
