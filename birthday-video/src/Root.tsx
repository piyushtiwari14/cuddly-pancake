import { Composition } from "remotion";
import { BirthdayFilm } from "./BirthdayFilm";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BirthdayFilm"
        component={BirthdayFilm}
        durationInFrames={1320}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
