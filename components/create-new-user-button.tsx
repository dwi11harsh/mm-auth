import Link from "next/link";

const CreateNewUserButton = () => {
  return (
    <>
      <div>
        <Link href="create-new-user">
          <button className="mr-8 mt-3 rounded-full relative w-36 h-10 cursor-pointer flex items-center border border-sky-900 bg-sky-900 group hover:bg-sky-900 active:bg-sky-900 active:border-sky-900">
            <span className="text-gray-200 font-semibold ml-8 transform group-hover:translate-x-20 transition-all duration-300">
              Add New
            </span>
            <span className="absolute right-0 h-full w-10 rounded-full bg-sky-900 flex items-center justify-center transform group-hover:translate-x-0 group-hover:w-full transition-all duration-300">
              <svg
                className="svg w-8 text-white"
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="12" x2="12" y1="5" y2="19"></line>
                <line x1="5" x2="19" y1="12" y2="12"></line>
              </svg>
            </span>
          </button>
        </Link>
      </div>
    </>
  );
};
export default CreateNewUserButton;
