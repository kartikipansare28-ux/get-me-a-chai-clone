export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="h-110 flex flex-col justify-center items-center text-white gap-3.5 p-20">
        <div className="flex gap-2 items-center justify-center">
          <p className="text-4xl font-bold">Buy Me a Chai</p>

          <span className="mt-2 cursor-pointer">
            <lord-icon
              src="https://cdn.lordicon.com/elcmkycs.json"
              trigger="loop"
              stroke="bold"
              state="loop-cycle"
              colors="primary:#ffffff,secondary:#ffc738,tertiary:#f24c00"
            />
          </span>
        </div>

        <p className="w-1/3 text-center">
          A crowdfunding platform Lorem ipsum dolor sit amet consectetur
          adipisicing elit.
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 rounded-3xl cursor-pointer"
          >
            Start Here
          </button>

          <button
            type="button"
            className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium text-sm px-4 py-2.5 rounded-3xl cursor-pointer"
          >
            Read More
          </button>
        </div>
      </div>

      <div className="h-0.5 bg-white opacity-20"></div>

      {/* FEATURES */}
      <div className="p-15">
        <h2 className="text-center text-white text-2xl font-bold mt-10">
          Your Fans can buy you a Chai
        </h2>

        < div className="flex justify-around mt-10 text-white mb-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4  rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/xvmmqwjv.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4  rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/cukgelaw.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4 rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/xjkryxnf.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>



        </div>
      </div>
      <div className="h-0.5 bg-white opacity-20"></div>

      <div className="p-15">
        <h2 className="text-center text-white text-2xl font-bold mt-10 mb-10 ">
          Learn more about us
        </h2>

        <div className="flex justify-around mt-10 text-white">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4  rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/xvmmqwjv.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4  rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/cukgelaw.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="bg-slate-900 p-3 px-4 rounded-full cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/xjkryxnf.json"
                trigger="hover"
                colors="primary:#ffffff,secondary:#848484"
              />
            </span>

            <p className="text-xl font-bold">Fans want to help</p>
            <p className="font-bold">
              Your fans are available for you
            </p>
          </div>

        </div>
      </div>


    </>
  );
}
