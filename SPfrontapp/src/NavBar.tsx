import "./NavBar.css";

function NavBar() {
  return (
    <>
      <div className="flex flex-row items-center gap-4 w-full text-xl bg-gray-300 p-4 bg-gradient-to-bl from-white to-gray-200 mb-2">
        <div className="w-1/2 flex flex-col gap-1 max-sm:w-full">
          <div className="flex flex-row gap-1 items-center">
            <div className="font-bold text-4xl">S&P500</div>
            <div className="font-semibold text-red-800 text-2xl">Predictor</div>
          </div>
          <div className="font-light text-sm">Market snapshot and trend signals</div>
        </div>
        <div className="flex flex-row items-center gap-8 w-1/2 justify-end pr-4 max-sm:hidden">
        <a href="/">
          <div className="px-7 py-1 rounded-xl shadow-xl border-gray-300 bg-gradient-to-r from-white to-gray-200 hover:text-white hover:from-sky-900 hover:to-sky-700 text-lg">Home</div>
        </a>
        <a href="https://en.wikipedia.org/wiki/S&P_500">
          <div className="px-7 py-1 rounded-xl shadow-xl border-gray-300 bg-gradient-to-r from-white to-gray-200 hover:text-white hover:from-sky-900 hover:to-sky-700 text-lg">History</div>
        </a>
        <a href="carlosblancodev.com">
          <div className="px-7 py-1 rounded-xl shadow-xl border-gray-300 bg-gradient-to-r from-white to-gray-200 hover:text-white hover:from-sky-900 hover:to-sky-700 text-lg">About</div>
        </a>
        </div>
      </div>
    </>
  );
}

export default NavBar;
