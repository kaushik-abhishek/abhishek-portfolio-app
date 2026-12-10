import { education } from '../../constants' // Import the education data

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-2 sm:left-1/2 -translate-x-1/2 w-1 bg-white h-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative mb-10 last:mb-0 pl-10 sm:w-1/2 ${
              index % 2 === 0
                ? 'sm:pl-0 sm:pr-10'
                : 'sm:ml-auto sm:pl-10 sm:pr-0'
            }`}
          >
            {/* Timeline Dot */}
            <span
              className={`absolute top-10 left-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#8245ec] border-2 border-white ${
                index % 2 === 0
                  ? 'sm:left-auto sm:right-0 sm:translate-x-1/2'
                  : 'sm:left-0'
              }`}
            ></span>

            {/* Content Section */}
            <div className="w-full p-4 sm:p-6 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105">
              {/* Flex container for image and text */}
              <div className="flex items-center gap-4 sm:gap-6">
                {/* School Logo/Image */}
                <div className="w-24 h-20 shrink-0 bg-white rounded-md overflow-hidden p-1">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Degree, School Name, and Date */}
                <div className="flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-xl sm:text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-base sm:text-sm text-gray-300">
                      {edu.school}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
              <p className="mt-4 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
