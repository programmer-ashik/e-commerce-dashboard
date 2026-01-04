import BoxBarChart from "@/app/share/chart/BarChart";
import { Icons } from "@/app/share/constant/Icons/Icons";

const Box = ({ title, icon, counts, iconColor, progress = true }) => {
  return (
    <div
      className={`
      w-[330px] h-[150px] flex flex-col items-center p-3 rounded-xl
      transition-all duration-700 ease-in-out
      shadow-[inset_0px_2px_8px_rgba(0,0,0,0.3)]
      border border-gray-200 dark:border-gray-800
      bg-background dark:bg-background
    `}
    >
      {/* Top Section: Icon, Info, and Graph */}
      <div className='flex justify-between items-center w-full h-full'>
        <div className='flex items-center justify-center gap-3 w-1/2'>
          <div className='flex justify-center items-center'>
            <p className={` text-${iconColor}`}>
              {icon || <span className='text-2xl'>💰</span>}
            </p>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <h2 className='text-sm font-semibold text-gray-400 uppercase tracking-tight'>
              {title || "TITLE"}
            </h2>
            <p className='text-2xl font-bold mt-1 dark:text-white'>
              {counts || "0,000"}
            </p>
          </div>
        </div>

        {/* Graph Area */}
        <div className='w-1/2 h-full rounded-md flex justify-center items-center overflow-hidden'>
          <BoxBarChart />
        </div>
      </div>

      {/* Divider */}
      <div className='w-full h-[1px] bg-gray-200 dark:bg-gray-800 mt-2 rounded-md transition-colors duration-700'></div>

      {/* Bottom Section: Stats Footer */}
      <div className='w-full h-1/3 mt-2 rounded-md flex justify-start items-center gap-3 px-3'>
        <p className='text-sm text-green-500 cursor-pointer font-bold flex items-center gap-0.5'>
          {progress ? Icons.upTrand : Icons.downTrand}
          <span className=''>32.34%</span>
        </p>
        <p className='text-sm cursor-pointer text-gray-500'>
          <span className='font-medium'>Increased</span> last Month
        </p>
      </div>
    </div>
  );
};
export default Box;
