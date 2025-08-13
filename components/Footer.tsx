import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-12 border-t border-green-400/10">
      <div className="container mx-auto text-center text-slate-500 text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-green-400 transition">About</a>
          <a href="#" className="hover:text-green-400 transition">Contact</a>
          <a href="#" className="hover:text-green-400 transition">Terms of Service</a>
        </div>
        <p className="mb-2">Made for creators, writers, and world builders.</p>
        <p>Powered by AI. Generated content may require review for accuracy and appropriateness.</p>
        <p>&copy; {new Date().getFullYear()} CCTV Prompt Generator. All Rights Reserved.</p>
      </div>
    </footer>
  );
};