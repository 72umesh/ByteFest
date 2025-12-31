import Link from "next/link";
import Image from "next/image";
import { PiMapPinThin } from "react-icons/pi";
import { FaCalendarDays } from "react-icons/fa6";
import { IoIosClock } from "react-icons/io";

interface Props{
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}
const EventCard = ({title, image, slug, location, date, time}:Props) => {
  return (
    <Link href={`/events/${slug}`} className="flex flex-col gap-2.5 event-card">
    <Image src={image} alt={title} width={410} height={300} className="h-75 w-full rounded-lg object-cover object-center" />

      <div className="flex flex-row items-center gap-2">
        <PiMapPinThin fontSize={14} />
        <p className="text-light-200 text-sm font-light">{location}</p> 
      </div>

      <p className="text-[20px] font-semibold line-clamp-1">{title}</p>

      <div className="flex flex-row flex-wrap items-center gap-4">
        <div className="flex-center gap-2">
          <FaCalendarDays fontSize={14} />
          <p className="text-light-200 text-sm font-light">{date}</p>
        </div> 
        <div className="flex-center gap-2">
          <IoIosClock fontSize={14} />
          <p className="text-light-200 text-sm font-light">{time}</p>
        </div> 
      </div> 
    </Link> 
  )
}

export default EventCard