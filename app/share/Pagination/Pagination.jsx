import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
  KeyboardDoubleArrowLeft,
  KeyboardDoubleArrowRight,
} from "@mui/icons-material";

export const CustomPagination = ({ count, page, onChange }) => {
  const pages = Array.from({ length: count }, (_, i) => i + 1);

  // Logic to show limited page numbers
  const visiblePages = pages.filter(
    (p) => p === 1 || p === count || Math.abs(p - page) <= 1
  );

  return (
    <div className='flex items-center justify-center gap-2 p-4 bg-background dark:bg-background border-t border-gray-200 dark:border-gray-800'>
      <button
        onClick={() => onChange(null, 1)}
        disabled={page === 1}
        className='p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-primery dark:text-primery'
      >
        <KeyboardDoubleArrowLeft sx={{ fontSize: 18 }} />
      </button>
      <button
        onClick={() => onChange(null, page - 1)}
        disabled={page === 1}
        className='p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-primery dark:text-primery'
      >
        <KeyboardArrowLeft sx={{ fontSize: 18 }} />
      </button>

      <div className='flex items-center gap-1 mx-2'>
        {visiblePages.map((p, index) => (
          <div key={p} className='flex items-center'>
            {index > 0 && visiblePages[index - 1] !== p - 1 && (
              <span className='px-2 text-primery dark:text-primery opacity-50'>
                ...
              </span>
            )}
            <button
              onClick={() => onChange(null, p)}
              className={`
                min-w-[36px] h-[36px] rounded-md font-bold text-sm transition-all
                ${
                  page === p
                    ? "bg-blue-600 text-white shadow-lg border-blue-600"
                    : "text-primery dark:text-primery hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
                }
              `}
            >
              {p}
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => onChange(null, page + 1)}
        disabled={page === count}
        className='p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-primery dark:text-primery'
      >
        <KeyboardArrowRight sx={{ fontSize: 18 }} />
      </button>
      <button
        onClick={() => onChange(null, count)}
        disabled={page === count}
        className='p-2 rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 text-primery dark:text-primery'
      >
        <KeyboardDoubleArrowRight sx={{ fontSize: 18 }} />
      </button>
    </div>
  );
};
