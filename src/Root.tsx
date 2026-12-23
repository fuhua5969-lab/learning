import React from "react";
import {Composition} from "remotion";
import {BabyCreamFilm} from "./StarbucksBrandFilm";
export const RemotionRoot:React.FC=()=> <Composition id="BabyCreamFilm" component={BabyCreamFilm} durationInFrames={360} fps={30} width={720} height={1280}/>;