import { Collapse, useDisclosure } from '@chakra-ui/react'

const CommentedVideo = ({ src, text, rotate }) =>
{
    const { isOpen, onToggle } = useDisclosure()

    return (
        <div className="flex flex-col items-center justify-center bg-pink-100 transition-all duration-300 hover:shadow-lg hover:bg-pink-200 cursor-pointer p-4 overflow-hidden rounded-xl">
            <video 
                className="w-[220px] h-[220px] object-cover rounded-lg mb-2" 
                style={{ transform: rotate ? "rotate(90deg)" : "none", transformOrigin: "center" }}
                src={src} 
                onMouseOver={onToggle} 
                onMouseOut={onToggle} 
                autoPlay 
                loop 
                muted 
                playsInline
            />
            <Collapse in={isOpen}>
                <h1 className="text-pink-400 font-bold uppercase pb-2">{text}</h1>
            </Collapse>
        </div>
    )
}

export default CommentedVideo;
