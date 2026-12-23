import React from "react";
import {Composition} from "remotion";
import {StarbucksBrandFilm} from "./StarbucksBrandFilm";
export const RemotionRoot: React.FC = () => <Composition id="StarbucksBrandFilm" component={StarbucksBrandFilm} durationInFrames={361} fps={30} width={720} height={1280} />;