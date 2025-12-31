import Link from "next/link";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 glass">
      <nav className="flex flex-row justify-between mx-auto container sm:px-10 px-5 py-4">
        
        <Link href="/" className="flex flex-row items-center gap-2">
          <p className="text-xl font-bold italic max-sm:hidden">ByteFest</p>
        </Link>

        <ul className="flex flex-row items-center gap-6">
            <Link href="/">Home</Link>
            <Link href="/">Events</Link>
            <Link href="/">Create Event</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;  
