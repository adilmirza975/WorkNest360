import React from "react";

const CreateTask = () => {
  return (
    <div className="flex justify-center w-full mt-10 gap-10 ">
      {/* Left Column: Others */}
      <div className="w-1/2 flex flex-col gap-6 h-[60%]">
        <div>
          <h3 className="text-green-400 mb-2 font-semibold text-lg">Task Title</h3>
          <input
            type="text"
            placeholder="Make a UI design"
            className="w-full px-4 py-3 rounded-lg bg-[#222] border border-green-700/50 text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-500 transition duration-300"
          />
        </div>

        <div>
          <h3 className="text-green-400 mb-2 font-semibold text-lg">Date</h3>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-lg bg-[#222] border border-green-700/50 text-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-500 transition duration-300"
          />
        </div>

        <div>
          <h3 className="text-green-400 mb-2 font-semibold text-lg">Assign To</h3>
          <input
            type="text"
            placeholder="Employee Name"
            className="w-full px-4 py-3 rounded-lg bg-[#222] border border-green-700/50 text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-500 transition duration-300"
          />
        </div>

        <div>
          <h3 className="text-green-400 mb-2 font-semibold text-lg">Category</h3>
          <input
            type="text"
            placeholder="Design, dev etc"
            className="w-full px-4 py-3 rounded-lg bg-[#222] border border-green-700/50 text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-500 transition duration-300"
          />
        </div>
      </div>

      {/* Right Column: Description + Button */}
      <div className="w-1/2 flex flex-col gap-6">
        <div>
          <h3 className="text-green-400 mb-2 font-semibold text-lg">Description</h3>
          <textarea
            cols="30"
            rows="10"
            className="w-full h-full min-h-[250px] px-4 py-3 rounded-lg bg-[#222] border border-green-700/50 text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-500 transition duration-300 resize-none"
          ></textarea>
        </div>

        <div className="flex justify-end mt-2">
          <button
            type="submit"
            className="w-full mt-5 px- py-3 rounded-lg bg-green-600 text-[#111] font-semibold text-lg hover:bg-green-500 "
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTask;
