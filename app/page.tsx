import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-primary to-secondary text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <header className="sticky top-0 p-5 bg-glass-effect backdrop-blur-md w-full flex justify-between items-center">
        <h1 className="text-3xl font-bold">Ultra Premium</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Features</a></li>
            <li><a href="#" className="hover:underline">Pricing</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </nav>
      </header>
      <main className="flex-1 flex flex-col justify-center items-center py-10">
        <h2 className="text-6xl font-extrabold tracking-tight">Welcome to a New Era of Excellence</h2>
        <p className="mt-5 text-xl">Experience the Next Generation of Premium User Experiences.</p>
        <div className="mt-10">
          <a 
            href="#contact"
            className="px-4 py-2 bg-secondary text-black font-semibold rounded hover:bg-opacity-75 transition-all"
          >
            Get Started
          </a>
        </div>
      </main>
      <footer className="p-5 text-center bg-black w-full">
        <p>&copy; 2023 Ultra Premium. All rights reserved.</p>
      </footer>
    </motion.div>
  );
}