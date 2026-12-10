import { experiences } from '../../constants'

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My professional experience includes working in an organization where I
          contributed to impactful projects and honed my skills in various
          roles.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-2 sm:left-1/2 -translate-x-1/2 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative mb-10 last:mb-0 pl-10 sm:w-1/2 ${
              index % 2 === 0
                ? 'sm:ml-auto sm:pl-10 sm:pr-0'
                : 'sm:pl-0 sm:pr-10'
            }`}
          >
            {/* Timeline Dot */}
            <span
              className={`absolute top-10 left-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#8245ec] border-2 border-white ${
                index % 2 === 0
                  ? 'sm:left-0'
                  : 'sm:left-auto sm:right-0 sm:translate-x-1/2'
              }`}
            ></span>

            {/* Content Section */}
            <div className="w-full p-4 sm:p-6 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105">
              {/* Flex Container for Image and Text */}
              <div className="flex items-center gap-4 sm:gap-6">
                {/* Company Logo */}
                <div className="w-24 h-20 shrink-0 bg-white rounded-md overflow-hidden p-1">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col min-w-0">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {experience.role}
                  </h3>
                  <h4 className="text-base sm:text-sm text-gray-300">
                    {experience.company}
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    {experience.date}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-gray-400">{experience.desc}</p>

              {/* Skills */}
              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill) => (
                    <li
                      key={skill}
                      className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
