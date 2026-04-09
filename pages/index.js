import CommentedImage from '../components/Commented Image'
import CommentedVideo from '../components/Commented Video'
import CornyQuestion from '../components/Corny Question'
import Polaroid from '../components/Polaroid'
import RandomButton from '../components/Random Button'

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import {
  Button,
  Code,
  useDisclosure,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from '@chakra-ui/react'

export default function Home() 
{
  const { isOpen, onOpen, onClose } = useDisclosure()
  const cancelRef = useRef()
  const [confirmed, setConfirmation] = useState(false)
  const [noCount, setNoCount] = useState(0)

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
      "If you say no, I will be really sad..."
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <>
    
      <header className="w-full py-4 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md sticky top-0 z-50 border-b border-pink-200 shadow-sm">
         <h1 className="text-pink-500 font-bold text-4xl mt-1 tracking-wider" style={{ fontFamily: '"Playfair Display", serif' }}>
            <span style={{ fontFamily: '"Great Vibes", cursive', fontSize: '3.5rem', marginRight: '15px' }}>Gaargee</span>
             & 
            <span style={{ fontFamily: '"Great Vibes", cursive', fontSize: '3.5rem', marginLeft: '15px' }}>Rajas</span>
         </h1>
         <p className="text-[#3d7350] text-xs font-bold tracking-[0.4em] uppercase mt-1 z-10">Promposal 2026</p>
      </header>

      <div className="w-full min-h-screen bg-[#f4ebd0] pt-16 pb-24 px-4 sm:px-10 overflow-hidden relative">
         <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-8 w-full max-w-7xl mx-auto pt-10">
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.56.20 AM (1).jpeg' 
               caption="🐼✨" 
               rotate="rotate-[-2deg]" 
               tapeColor="bg-pink-400"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.56.20 AM (2).jpeg' 
               caption="💖" 
               rotate="rotate-[3deg]" 
               tapeColor="bg-[#a8d5ba]"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.56.20 AM.jpeg' 
               caption="📸✨" 
               rotate="rotate-[1deg]" 
               tapeColor="bg-red-400"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.38.52 AM (1).jpeg' 
               caption="🥺❤️" 
               rotate="rotate-[-4deg]" 
               tapeColor="bg-pink-300"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.56.21 AM.jpeg' 
               caption="🤞🤍" 
               rotate="rotate-[2deg]" 
               tapeColor="bg-yellow-200"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.38.52 AM.jpeg' 
               caption="😇🌸" 
               rotate="rotate-[4deg]" 
               tapeColor="bg-[#a8d5ba]"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.38.53 AM (1).jpeg' 
               caption="✌️😎" 
               rotate="rotate-[-1deg]" 
               tapeColor="bg-pink-400"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.38.53 AM.jpeg' 
               caption="🤪💕" 
               rotate="rotate-[3deg]" 
               tapeColor="bg-red-300"
            />
            <Polaroid 
               src='/WhatsApp Image 2026-04-10 at 1.38.54 AM.jpeg' 
               caption="✨🥰" 
               rotate="rotate-[-3deg]" 
               tapeColor="bg-[#a8d5ba]"
            />
         </div>
      </div>

      <div className="text-center w-full h-64 bg-pink-200 drop-shadow-xl">
        <h1 className="p-20 tracking-wide text-6xl font-bold text-pink-400 uppercase drop-shadow-xl">So I heard...</h1>
      </div>

      <div className="flex flex-col items-center text-center w-full h-96 bg-pink-50 p-10">
        <div className="flex flex-row items-center text-center w-full h-5/6 bg-pink-50">
          <h1 className='w-1/3 text-pink-300 font-bold text-6xl'>You Need</h1>
          <img src='https://sweezy-cursors.com/wp-content/uploads/cursor/milk-amp-mocha-bear-love/milk-mocha-bear-love-custom-cursor.png' width={600}/>
          <h1 className='w-1/3 text-pink-300 font-bold text-6xl'>Someone For</h1>
        </div>
        <h1 className="w-full h-1/4 text-pink-300 font-bold text-6xl uppercase">prom</h1>
      </div>

      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-pink-200 py-20 px-4 sm:px-10 shadow-inner z-20 relative">
        <h1 className="tracking-widest text-6xl font-bold text-pink-400 uppercase mb-16 drop-shadow-md">So...</h1>
        
        <div className="w-full max-w-4xl mx-auto mb-16 relative">
           <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden border-[8px] sm:border-[16px] border-white shadow-2xl bg-black">
              {/* Perfectly mathematically rotated sizing to prevent ANY zooming or aspect-ratio breakage */}
              <video 
                 autoPlay loop muted playsInline 
                 className="absolute top-1/2 left-1/2 max-w-none" 
                 style={{ 
                    width: "56.25%", 
                    height: "177.77%", 
                    objectFit: "contain",
                    transform: "translate(-50%, -50%) rotate(-90deg)" 
                 }}
              >
                  <source src="/video.mp4" type="video/mp4" />
              </video>
           </div>
        </div>

        <h1 className='w-full text-pink-400 font-bold text-6xl text-center uppercase drop-shadow-sm'>Would you</h1>
      </div>

      <div className="flex flex-row justify-around items-center text-center w-full h-96 bg-pink-50 p-5">
        <h1 className='w-2/3 text-pink-300 font-bold text-6xl'>Uh</h1>
      </div>



      <CornyQuestion 
        question="I might just be a Minion, but you are my one in a million. 😉"
        nonactive="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/0a76b087-d923-4acf-85c5-118e6b81c7a0/d70lfsz-0a567aaf-a3ec-4cca-ac87-3820e4727e8f.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzBhNzZiMDg3LWQ5MjMtNGFjZi04NWM1LTExOGU2YjgxYzdhMFwvZDcwbGZzei0wYTU2N2FhZi1hM2VjLTRjY2EtYWM4Ny0zODIwZTQ3MjdlOGYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.PZQsxdrOyzYABwsLATW4K94fX8RQBzUIzLrR-l8BDPU"
        active="https://i.redd.it/v0ep5v1vbl331.png"
        secondary
        right
      />

      <div className="w-full bg-[#f4ebd0] flex justify-center items-center py-20 px-4 sm:px-10 z-10 relative">
        <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm shadow-2xl rounded-[3rem] border-4 border-white p-8 sm:p-16 flex flex-col items-center justify-center gap-12 text-center relative overflow-hidden">
             
             {/* Decorative glow */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 translate-x-1/2 -translate-y-1/2"></div>
             
             <h1 className="w-full md:w-5/6 text-pink-500 font-bold text-4xl sm:text-5xl lg:text-6xl z-10 leading-tight drop-shadow-sm">
                Prom ki raat hogi bright, agar tum bolo yes tonight
             </h1>

             {/* Button Container with proper vertical center alignment so the 'No' button doesn't float weirdly when 'YES' grows */}
             <div className="flex flex-row justify-center items-center flex-wrap gap-8 z-10 min-h-[160px] w-full mt-4">
                <button 
                  className="bg-green-500 hover:bg-green-600 shadow-xl text-white font-bold rounded-3xl transition-all origin-center"
                  style={{ 
                    fontSize: noCount * 25 + 24, 
                    padding: `${noCount * 12 + 20}px ${noCount * 20 + 32}px` 
                  }}
                  onClick={ onOpen }
                >
                  YES
                </button>

                <button 
                  className="bg-red-500 hover:bg-red-600 shadow-xl text-white font-bold py-5 px-10 text-2xl rounded-2xl transition-all hover:scale-105"
                  onClick={() => setNoCount(noCount + 1)}
                >
                   {getNoButtonText()}
                </button>
             </div>

             <AnimatePresence>
               {isOpen && (
                 <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-md px-4"
                 >
                   <motion.div 
                     initial={{ scale: 0.5, y: 100, rotate: -10 }}
                     animate={{ scale: 1, y: 0, rotate: 0 }}
                     exit={{ scale: 0.5, y: -100, opacity: 0 }}
                     transition={{ type: "spring", bounce: 0.5 }}
                     className="bg-white p-10 sm:p-14 rounded-[3rem] shadow-2xl flex flex-col items-center max-w-lg w-full text-center relative border-8 border-pink-100"
                   >
                     <div className="absolute -top-10 -left-10 text-7xl sm:text-8xl origin-bottom-right animate-bounce z-10" style={{ animationDuration: '2s' }}>🙈</div>
                     <div className="absolute -bottom-8 -right-8 text-7xl sm:text-8xl animate-pulse z-10">💖</div>
                     
                     <h2 className="text-5xl font-bold text-pink-500 mb-6" style={{ fontFamily: '"Playfair Display", serif' }}>OMG!</h2>
                     <p className="text-2xl text-gray-700 mb-10 font-medium tracking-wide">
                        You actually said YES! 
                        <br/>
                        <span className="text-xl text-gray-400 mt-4 block italic">My heart is doing flips right now!</span>
                     </p>
                     
                     <button 
                        className="bg-pink-400 hover:bg-pink-500 text-white font-bold py-4 px-10 rounded-full shadow-lg transform hover:scale-110 transition-all text-xl"
                        onClick={() => {
                           onClose();
                           setConfirmation(true);
                           setTimeout(() => {
                              document.getElementById('ticket-section')?.scrollIntoView({ behavior: 'smooth' });
                           }, 400);
                        }}
                     >
                        Claim Your Ticket! 🎟️
                     </button>
                   </motion.div>
                 </motion.div>
               )}
             </AnimatePresence>
        </div>
      </div>

      {
        confirmed ? 
        <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1.2 }}
            className="flex flex-col justify-center items-center text-center w-full min-h-screen bg-[#f4ebd0] p-8 py-20 drop-shadow-xl z-30 relative" 
            id="ticket-section"
        >
          <div className="flex flex-col items-center justify-center gap-6 text-center w-full max-w-lg bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border-[6px] border-double border-pink-300 relative overflow-hidden" style={{ fontFamily: '"Playfair Display", serif' }}>
            
            {/* Decorative background overlay */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }}></div>
            
            <h1 className='text-pink-500 mb-2 z-10' style={{ fontFamily: '"Great Vibes", cursive', fontSize: '4.5rem', lineHeight: '1.2' }}>She Said Yes!</h1>
            <p className='text-pink-400 text-xl font-medium mb-6 z-10 italic'>I can&apos;t wait for our magical night together.</p>

            <div className="w-full h-px bg-pink-200 mb-6 z-10"></div>

            <div className="flex flex-col gap-6 text-left w-full px-2 z-10">
              <div className="flex justify-between items-end border-b-2 border-dotted border-pink-100 pb-2">
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-sans">Partner</span>
                <span className="text-gray-800 font-semibold text-2xl">Gaargee Sankhe</span>
              </div>
              
              <div className="flex justify-between items-end border-b-2 border-dotted border-pink-100 pb-2">
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-sans">Your Name</span>
                <span className="text-gray-800 font-semibold text-2xl">Rajas Patil</span>
              </div>
              
              <div className="flex justify-between items-end border-b-2 border-dotted border-pink-100 pb-2">
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-sans">Date</span>
                <span className="text-gray-800 font-semibold text-2xl">11 April</span>
              </div>

              <div className="flex justify-between items-end border-b-2 border-dotted border-pink-100 pb-2">
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-sans">Time</span>
                <span className="text-gray-800 font-semibold text-2xl">7 PM</span>
              </div>

              <div className="flex justify-between items-end pb-2">
                <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-sans">Location</span>
                <span className="text-gray-800 font-semibold text-2xl text-right">Phase 3 lawn</span>
              </div>
            </div>

            <div className="w-full h-px bg-pink-200 mt-6 mb-4 z-10"></div>
            
            <p className='text-pink-400 font-bold text-3xl mt-2 z-10' style={{ fontFamily: '"Great Vibes", cursive' }}>See you soon! 💖</p>
          </div>
        </motion.div>
        : 
        <></>
      }
    
    </>
  )
}
