
import React from "react";
import {Composition} from "remotion";
import {Scene} from "./Scene";

export const Root = () => {
  return (
    <>
      <Composition
        id="Hello3D"
        component={Scene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
