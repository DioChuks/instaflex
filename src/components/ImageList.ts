import Image1 from '../assets/img1.jpg'
import Image2 from '../assets/img2.png'
import Image3 from '../assets/img3.jpg'
import Image4 from '../assets/img4.png'
import Image5 from '../assets/img5.png'
import Image6 from '../assets/img6.png'
import Cover from '../assets/cover_img.png'
import Profile from '../assets/profile_img.jpg'
import LeftArrow from '../assets/maki_arrow.svg'
import PopDots from '../assets/pop_dots.svg'
import GoldCheck from '../assets/gold_check.svg'
import BlueCheck from '../assets/blue_check.svg'
import PlusCircle from '../assets/plus_circle.svg'
import LocationIcon from '../assets/location.svg'




// Image categories mapping each category to its corresponding images
export const shopImages = {
  female: [Image3],
  male: [Image4],
  gowns: [Image6],
  shirts: [Image1],
  pants: [Image2],
  bags: [Image5]
};

// user based images for profile and cover image
export const userImages = {
    cover: Cover,
    profile: Profile,
}

// icons
export const appIcons = {
    leftArrow: LeftArrow,
    popDots: PopDots,
    goldCheck: GoldCheck,
    blueCheck: BlueCheck,
    plusCircle: PlusCircle,
    location: LocationIcon,
}
