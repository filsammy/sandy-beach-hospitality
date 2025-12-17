
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PlaneTraceImageProps {
  className?: string;
  width?: number;
  height?: number;
  rotation?: number;
}

export const PlaneTraceImage: React.FC<PlaneTraceImageProps> = ({
  className,
  width = 200,
  height = 200,
  rotation = 0,
}) => {
  return (
    <div
      className={cn("absolute z-10", className)}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <Image
        src="/images/plane-trace.png"
        alt="Plane trace"
        width={width}
        height={height}
        className=""
      />
    </div>
  );
};
