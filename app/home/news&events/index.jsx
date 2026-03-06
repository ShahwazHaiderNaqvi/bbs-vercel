import Events from "./sections/events/index.jsx";
import News from "./sections/news/index.jsx";

import Sections from "./sections/index.jsx";

const NewsEventsSection = ({
  newsList = [],
  eventList = []
}) => {
  return (
    <div className="flex justify-center  items-center pt-10 pb-14  bg-[#F5F5F5]">
      <div className="grid grid-cols-1 sm:gap-24 gap-10 md:mx-20 sm:mx-10  md:flex-row w-full max-w-[74rem] px-10"> 
      <News newsList={newsList} />
      <Events eventList={eventList} />
        {/* <Sections
          Component={() => <Events eventList={eventList} />}
          title={"Events"}
          width={"w-full"}
          height={null}
        /> */}
          {/* <Sections
          Component={() => <News newsList={newsList} />}
          title={"News"}
          width={"w-full"}
          Tag={"marquee"}
          height={"h-[20vh]"}
        /> */}
      
      </div>
    </div>
  );
};

export default NewsEventsSection;
