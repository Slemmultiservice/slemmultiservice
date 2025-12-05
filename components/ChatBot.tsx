import React from 'react';

export const ChatBot: React.FC = () => {
  return (
    <a
      href="https://wa.me/2348072263264"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:bg-[#1DA851] transition transform hover:scale-105 flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <img 
        src="https://i.ibb.co/Cs06Z64z/whatsapp-2.png" 
        alt="WhatsApp"
        className="w-8 h-8"
      />
    </a>
  );
};
