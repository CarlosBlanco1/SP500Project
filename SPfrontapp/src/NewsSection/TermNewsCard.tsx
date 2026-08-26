import type { TermNewsSummary } from "./Data";

export function TermNewsCard({ termNews }: { termNews: TermNewsSummary }) {
  return (
    <>
      <div className="rounded-2xl border border-gray-300 shadow-2xl bg-gradient-to-r from-white to-gray-100 w-4/6 max-md:w-[90%]">
        <a href={termNews.News.Link}>
          <div className="flex flex-col items-center m-3">
            <div className="flex flex-col border border-gray-200 w-5/6 rounded-xl mt-2">
              <div>
                <img className="rounded-t-xl" 
                src={termNews.News.ImageUrl || "/default.jpeg"}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/default.jpeg";
                }}></img>
              </div>
              <div className="pl-2 text-lg font-semibold">{termNews.Term}</div>
              <div className="pl-2 text-sm font-light"> {termNews.Mentions} mentions over the last month </div>
            </div>
            <div className="text-sm max-md:text-xs w-5/6"> {termNews.News.Title}</div>
          </div>
        </a>
      </div>
    </>
  );
}
