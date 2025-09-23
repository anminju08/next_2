"use client";
import { useQuery } from "@tanstack/react-query";

type WeatherType = {
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
};

const fetchWeather = async (): Promise<WeatherType> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Seoul&lang=kr&appid=ef23a61e94f59784b8451d12c0d07da8`
  );
  if (!res.ok) throw new Error(res.statusText);
  return (await res.json()) as WeatherType;
};

export default function QueryUse() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["weather", "seoul"],
    queryFn: fetchWeather,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  return (
    <figure>
      <img
        src={`https://openweathermap.org/img/wn/${data?.weather?.[0]?.icon}.png`}
        alt={data?.weather?.[0]?.main}
      />
      <figcaption>{data?.weather?.[0]?.description}</figcaption>
    </figure>
  );
}

