import React from "react";
import { Composition } from "remotion";
import { StudioIntro } from "./StudioIntro";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="StudioIntro"
      component={StudioIntro}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
