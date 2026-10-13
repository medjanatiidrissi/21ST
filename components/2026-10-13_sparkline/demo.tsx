import { Sparkline, SparklineChart } from "@/components/ui/sparkline";

export default function SparklineDefault() {
  return (
    <Sparkline
      data={[8, 14, 10, 18, 15, 22, 19, 27, 24, 31]}
      className="w-64 max-w-full"
    >
      <SparklineChart aria-label="Trend over the last 10 periods" />
    </Sparkline>
  );
}
