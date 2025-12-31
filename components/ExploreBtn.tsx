'use client'
import { IoMdArrowDown } from "react-icons/io";

const ExploreBtn = () => {
  return (
        <button type="button" id="explore-btn" className="mt-7 mx-auto" >
            <a href="#events" className="flex-center gap-2 text-center w-full">
                Explore Events
                <IoMdArrowDown size={24}/>
            </a>
        </button>
  )
} 

export default ExploreBtn