import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import events from "@/lib/constant";

const Page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You cant miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>

      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="grid md:grid-cols-3 gap-10 sm:grid-cols-2 grid-cols-1">
          {events.map((event) => (
            <li key={event.title} className="list-none">
              <EventCard {...event}  />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
