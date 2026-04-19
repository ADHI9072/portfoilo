export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 bg-black">
      <div className="container mx-auto px-6 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} Adithyan VK. All rights reserved.</p>
        <p className="mt-2">Built with Next.js, Tailwind CSS, & Framer Motion</p>
      </div>
    </footer>
  );
}
