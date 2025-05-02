import "./event.css";

const EventDetails = () => {
  const isPublic = true;

  return (
    <section className="event-details-container">
      <div className="event-detail-header">
        {/* Back Button */}
        <button className="ml-2 py-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="#3999BF"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        <div className="flex flex-col items-center space-y-1">
          {/* Title and Tag Grouped */}
          <div className="event-title-container">
            <div className="event-title">Event Title: The Road Ahead</div>
            <span className="event-status-tag">Upcoming</span>
          </div>

          {/* User Role */}
          <div className="user-role text-center">(Attendee)</div>

          {/* Date & Time */}
          <div className="w-full flex justify-center">
            <div className="event-date-time px-6 inline-flex items-center gap-4">
              
              {/* Calendar Icon Circle */}
              <div className="flex items-center justify-center w-6 h-6 rounded-[100px] bg-cyan-500/30 outline-[10px] outline-cyan-500/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#FFFFFF"
                  className="size-6"
                >
                  <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                  <path
                    fill-rule="evenodd"
                    d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>

              {/* Date and Time Text */}
              <div className="flex flex-col text-zinc-500 font-['SF_Pro'] text-xl leading-relaxed">
                <div>
                  <span className="font-bold">Date:</span>
                  <span className="ml-1 font-normal">May 15, 2025</span>
                </div>
                <div>
                  <span className="font-bold">Time:</span>
                  <span className="ml-1 font-normal">7:00 PM - 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Optional right spacer to keep center alignment balanced */}
        <div className="w-6" />
      </div>

      {/* Image with Tag */}
      <div className="w-full flex justify-center">
        <div className="relative w-[80vw] max-w-[1100px]">
          {/* Tag on top-left */}
          <div
            className={`absolute lg:top-7 lg:left-7 lg:px-5 lg:py-2.5 top-4 left-4 px-3 py-1.5 rounded-xl inline-flex items-center gap-1 ${
              isPublic ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <span className="text-white lg:text-xl font-bold font-['SF_Pro'] leading-snug">
              {isPublic ? "Public" : "Private"}
            </span>
          </div>

          {/* Event Image */}
          <img
            className="w-full aspect-[2.2] object-cover rounded-[20px]"
            src="https://images.unsplash.com/photo-1745750747233-c09276a878b3?w=1400&auto=format&fit=crop&q=60"
            alt="Event"
          />
        </div>
      </div>
      <div className="w-[80vw] pt-5 mx-auto lg:text-xl text-justify space-y-5 font-['SF_Pro']">
        <p>
          Join us for an exciting day of creativity and collaboration at the
          Spring Coding Hackathon! Whether you're a beginner or an expert, come
          team up, solve real-world problems, and build amazing projects.
          Prizes, snacks, and lots of fun guaranteed!
        </p>

        <p>
          <span className="text-cyan-500 font-bold font-['SF_Pro']">
            Location:
          </span>
          <span className="text-black font-normal font-['SF_Pro']">
            {` `}Innovation Hub, City Center
          </span>
        </p>

        <p>
          <span className="text-cyan-500 font-bold font-['SF_Pro']">
            Event Theme:
          </span>
          <span className="text-black font-normal font-['SF_Pro']">
            {` `}Tech Hub, California
          </span>
        </p>
      </div>

      {/* Organizer info */}
      <div className="w-full flex justify-center bg-white py-5">
        <div className="w-[80vw] max-w-[1100px] bg-cyan-500/5 rounded-[10px] flex flex-col items-center gap-3 px-6 py-4">
          <div className="text-cyan-500 lg:text-xl font-bold font-['SF_Pro']">
            Organizer
          </div>

          <div
            data-state="Enabled"
            data-style="Surface"
            className="min-h-10 px-4 py-1 rounded-[40px] outline-1 outline-cyan-500/30 flex justify-center items-center gap-2"
          >
            <img
              className="w-6 h-6"
              src="https://placehold.co/24x24"
              alt="Organizer avatar"
            />
            <div className="text-black lg:text-xl font-['SF_Pro'] leading-tight">
              Jame Hemlington
            </div>
          </div>

          <div className="text-center space-y-2">
            <p>
              <span className="text-black lg:text-xl font-bold font-['SF_Pro']">
                Phone:
              </span>
              <span className="text-black lg:text-xl font-normal font-['SF_Pro']">
                {" "}
                (84) 0909 456 234
              </span>
            </p>
            <p>
              <span className="text-black lg:text-xl font-bold font-['SF_Pro']">
                Email:
              </span>
              <span className="text-black lg:text-xl font-normal font-['SF_Pro']">
                {" "}
                jame123@gmail.com
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
