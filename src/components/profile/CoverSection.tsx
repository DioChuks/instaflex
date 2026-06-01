import { appIcons, userImages } from "../ImageList";

export default function CoverSection() {
  return (
    <section id="coverBlock" className='relative w-full max-w-md h-full overflow-hidden mx-auto'>
        <div id="coverContainer" className='w-full h-full'>
            <img src={userImages.cover} alt="cover" className='w-full h-full object-contain' />
        </div>

        <div id="controls" className='z-20 inset-0 absolute flex items-center justify-between px-4 pointer-events-none'>
            <button id="leftArrow" className='pointer-events-auto top-11/12 -translate-y-11/12 left-4 p-2 bg-white/10 rounded-full' onClick={() => alert('going back...')}>
            <img src={appIcons.leftArrow} alt="left arrow" />
            </button>
            <button id="popDots" className='pointer-events-auto top-11/12 -translate-y-11/12 right-4 p-2 bg-white/10 rounded-full' onClick={() => alert('actions')}>
            <img src={appIcons.popDots} alt="pop dots" />
            </button>
        </div>
    </section>
  )
}
