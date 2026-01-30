import { useQuery } from "@tanstack/react-query";
import { fetchtodayprediction } from "./Prediction/Data";

function PredictionPage() {
  const {
    data: prediction,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["predictionArray"],
    queryFn: () => fetchtodayprediction(),
  });

  if (isLoading) return <div>Loading ...</div>;
  if (isError)
    return <div>An error has ocurred while fetching the prediction!</div>;
  if (prediction == undefined) return <div>Prediction was undefined</div>;

  return (
    <>
      <div className="flex justify-center my-5">
        <div className="shadow-xl rounded-xl border-gray-300 bg-gradient-to-r from-white to-gray-200 w-1/4 max-md:w-[50%] max-sm:w-[90%]">
          <div className="flex flex-col gap-6 m-4 p-5 shadow-xl rounded-xl border-gray-500 bg-gradient-to-bl from-white to-gray-200">
            <div className="flex flex-row gap-2 mb-3 max-md:mb-1 items-center">
              {prediction.WillTomorrowIncrease ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#166534"
                  className="icon icon-tabler icons-tabler-filled icon-tabler-thumb-up"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M13 3a3 3 0 0 1 2.995 2.824l.005 .176v4h2a3 3 0 0 1 2.98 2.65l.015 .174l.005 .176l-.02 .196l-1.006 5.032c-.381 1.626 -1.502 2.796 -2.81 2.78l-.164 -.008h-8a1 1 0 0 1 -.993 -.883l-.007 -.117l.001 -9.536a1 1 0 0 1 .5 -.865a2.998 2.998 0 0 0 1.492 -2.397l.007 -.202v-1a3 3 0 0 1 3 -3z" />
                  <path d="M5 10a1 1 0 0 1 .993 .883l.007 .117v9a1 1 0 0 1 -.883 .993l-.117 .007h-1a2 2 0 0 1 -1.995 -1.85l-.005 -.15v-7a2 2 0 0 1 1.85 -1.995l.15 -.005h1z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#dc2626"
                  className="icon icon-tabler icons-tabler-filled icon-tabler-alert-triangle"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 1.67c.955 0 1.845 .467 2.39 1.247l.105 .16l8.114 13.548a2.914 2.914 0 0 1 -2.307 4.363l-.195 .008h-16.225a2.914 2.914 0 0 1 -2.582 -4.2l.099 -.185l8.11 -13.538a2.914 2.914 0 0 1 2.491 -1.403zm.01 13.33l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -7a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z" />
                </svg>
              )}
              <h1
                className={[
                  "text-2xl max-md:text-lg font-semibold",
                  prediction.WillTomorrowIncrease
                    ? "text-green-800"
                    : "text-red-600",
                ].join(" ")}
              >
                Tomorrow's prediction
              </h1>
            </div>
            <div className="flex flex-col gap-4 max-md:gap-2 text-base max-md:text-sm">
              <p>
                Prediction:{" "}
                {prediction.WillTomorrowIncrease
                  ? "Value will increase tomorrow \u25B2"
                  : "Value will decrease tomorrow \u25BC"}
              </p>
              <p>Confidence: {prediction.Confidence.toFixed(2)} %</p>
              <hr />
              <p>Model accuracy: 57.41%</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PredictionPage;
