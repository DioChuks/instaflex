import { appIcons, userImages } from "../ImageList";

export default function ImageSection() {
    return (
        <div id="profileImageContainer" className='relative h-20'>
            {/* profile image */}
            <div
                id="profileImage"
                className='z-20 absolute -top-12 left-4 bg-white p-0.5 rounded-full'
            >
                <img src={userImages.profile} alt="profile" className='w-22.5 h-22.5 rounded-full' />
                {/* plus circle */}
                <button
                onClick={() => alert('add image')}
                id="plusCircle"
                className='z-20 absolute bottom-2 bg-white p-0.5 rounded-full'
                >
                <img src={appIcons.plusCircle} alt="plus circle" />
                </button>
                {/* company title */}
                <div
                id="companyTitle"
                className='z-20 absolute bottom-1 -right-6 bg-black rounded-xl border-2 border-white py-2.5 px-1.5 text-sm font-bold text-white'
                >
                Next
                {/* gold checkmark */}
                <img src={appIcons.goldCheck} alt="gold checkmark" className='absolute -right-2' />
                </div>
            </div>
            {/* edit profile btn */}
            <button
                onClick={() => alert('edit profile')}
                id="editProfile"
                className='absolute top-4 right-4 bg-white text-black rounded-full text-[12px] py-0.5 px-2.5 border border-[#CBCBCB]'
            >
                Edit Profile
            </button>
        </div>
    )
}
