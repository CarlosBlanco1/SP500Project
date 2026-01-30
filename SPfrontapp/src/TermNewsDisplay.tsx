import { useQuery } from "@tanstack/react-query";
import { fetchrecentnews } from "./NewsSection/Data";
import { TermNewsCard } from "./NewsSection/TermNewsCard";

export function TermNewsDisplay() {
  const {
    data: termNewsCollection,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["termNews"],
    queryFn: () => fetchrecentnews(),
  });

  if (isLoading) return <div>Loading ...</div>;

  if (termNewsCollection == undefined)
    return <div> Data was not defined! </div>;

  if (error) return <div> An error ocurred! </div>;

  return (
    <>
      <div className="pt-3 flex flex-col">
        <div className="flex justify-center">
          <div className="font-bold text-4xl my-5">What's the market talking about?</div>
        </div>
        <div className="grid md:grid-cols-2 gap-2 place-items-center">
          {termNewsCollection.map((t) => {
            return <TermNewsCard termNews={t} />;
          })}
        </div>
      </div>
    </>
  );
}
