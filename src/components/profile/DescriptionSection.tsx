import { appIcons } from "../ImageList";

export default function DescriptionSection() {
    return (
        <div id="profileDescriptionContainer" className='w-11/12 mx-auto'>
            <p id="profileDescription" className='font-semibold text-xs'>
            [Founder] CEO & founder, Next Technologies
            I Inspire lives and aim at transforming problems into
            solutions while keeping it safe. Lets Journey ❤️
            </p>
            <p id="location" className='inline-flex gap-1 text-xs text-[#8F8F8F]'>
            <img src={appIcons.location} alt="location" />
            Enugu State, Nigeria
            </p>
      </div>
    )
}
