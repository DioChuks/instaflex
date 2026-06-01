import { appIcons } from "../ImageList";

export default function DetailSection() {
    return (
        <section
            id="profileDetailsContainer"
            className='w-11/12 mx-auto h-full flex gap-2 justify-between mb-2.5'
        >
            <div id="profileNames" className='max-w-40.5'>
                <div
                className='flex items-center gap-1'
                >
                <h2 className='font-medium text-base line-clamp-1'>Raphael Ugo Chigozie </h2>
                <img src={appIcons.blueCheck} alt="verified" />
                </div>
                <p>@ugoraphael</p>
            </div>
            <div id="profileStats" className='flex gap-2 items-end justify-end'>
                <div className='space-y-2'>
                <p className='font-semibold text-sm line-clamp-1'>3.5M</p>
                <p className='text-xs text-[#CBCBCB]'>Followers</p>
                </div>
                <div className='space-y-2'>
                <p className='font-semibold text-sm line-clamp-1'>2.3K</p>
                <p className='text-xs text-[#CBCBCB]'>Following</p>
                </div>
                <div className='space-y-2'>
                <p className='font-semibold text-sm line-clamp-1'>406</p>
                <p className='text-xs text-[#CBCBCB]'>Posts</p>
                </div>
            </div>
        </section>
    )
}
