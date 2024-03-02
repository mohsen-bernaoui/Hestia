const ProjectCard = () => {
    return ( 
        <div className="mb-2 rounded-lg bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
        <div className="flex items-center  rounded-lg justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark bg-gradient-to-r from-graydegrade to-graydouble">
          <h3 className="font-medium text-lg text-black  w-full h-full uppercase dark:text-white">Projects</h3>
          <button
            className=" cursor-pointer outline-none hover:rotate-90 duration-300"
            title="Add New"
          >
            <svg
              className="stroke-black fill-none group-hover:fill-graydouble group-active:stroke-teal-200 group-active:fill-teal-600 group-active:duration-0 duration-300"
              viewBox="0 0 24 24"
              height="30px"
              width="30px"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-width="1.5"
                d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
              ></path>
              <path stroke-width="1.5" d="M8 12H16"></path>
              <path stroke-width="1.5" d="M12 16V8"></path>
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6.5">
          {/* Project Entry 1 */}
          <div className="rounded-md bg-gradient-to-r from-red-500 to-red-500 p-6.5 text-white hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300">
            <h4 className="text-lg font-semibold">E-Commerce Website</h4>
            <p className="text-sm mb-2">2021 - Ongoing</p>
            <p className="text-sm mb-4">
              Developed a fully functional e-commerce website with features such as product catalog, user authentication, and online payment integration.
            </p>
            <span className="text-xs font-bold bg-white text-red-500 py-1 px-2 rounded-full">
              Featured Project
            </span>
          </div>

          {/* Project Entry 2 */}
          <div className="rounded-md bg-gradient-to-r from-yellow-400 to-yellow-600 p-6.5 text-white hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300">
            <h4 className="text-lg font-semibold">Task Management App</h4>
            <p className="text-sm mb-2">2020 - 2021</p>
            <p className="text-sm mb-4">
              Created a task management application to streamline workflow and improve team collaboration.
            </p>
            <span className="text-xs font-bold bg-white text-yellow-500 py-1 px-2 rounded-full">
              Ongoing Project
            </span>
          </div>

          {/* Add more Project Entries here */}
        </div>
      </div>
     );
}
 
export default ProjectCard;