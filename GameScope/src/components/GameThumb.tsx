
import { useEffect, useState } from "react";
import { getSteamImageSources } from "../steamImages";

interface GameThumbProps {
  appId: string;
  name: string;
  className: string;
  preferredImage?: string | null;
}

function GameThumb({
  appId,
  name,
  className,
  preferredImage,
}: GameThumbProps) {
  const sources = getSteamImageSources(appId, preferredImage);
  const [sourceIndex, setSourceIndex] = useState(0);

  useEffect(() => {
    setSourceIndex(0);
  }, [appId, preferredImage]);

  const currentSource = sources[sourceIndex];

  useEffect(() => {
    console.log("GameThumb image:", {
      appId,
      preferredImage,
      currentSource,
    });
  }, [appId, preferredImage, currentSource]);

  if (!currentSource) {
    return (
      <span className={`${className} ${className}-empty`}>
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      className={className}
      src={currentSource}
      alt={name}
      onError={() => {
        console.error("GameThumb image failed:", currentSource);
        setSourceIndex((index) => index + 1);
      }}
    />
  );
}

export default GameThumb;
