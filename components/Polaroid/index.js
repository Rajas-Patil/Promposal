const Polaroid = ({ src, rotate, tapeColor }) => {
    return (
        <div 
            className={`bg-[#fdfbf7] p-3 sm:p-4 pb-8 sm:pb-12 shadow-xl relative transition-all duration-300 hover:scale-110 hover:z-50 hover:shadow-2xl w-full cursor-pointer break-inside-avoid inline-block mb-6 ${rotate}`}
        >
            {/* The tape at the top */}
            {tapeColor && (
                <div 
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 opacity-80 backdrop-blur-sm z-10 ${tapeColor} rotate-[-2deg] shadow-sm`}
                ></div>
            )}
            
            {/* The corner sticker */}
            {tapeColor === 'bg-pink-400' && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#3d7350] rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-md transform rotate-12 border-2 border-white">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                </div>
            )}

            <div className="w-full bg-gray-100 shadow-inner flex items-center justify-center overflow-hidden">
                <img src={src} className="w-full h-auto object-contain max-h-[600px]" alt="Memory" />
            </div>
        </div>
    )
}

export default Polaroid;
