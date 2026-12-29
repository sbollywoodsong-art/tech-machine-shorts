import {Composition} from 'remotion';
import {Video} from './Video';
import generated from './generated.json';

const FPS = 30;

export const Root = () => (
  <Composition
    id="Short"
    component={Video}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={Math.ceil(generated.durationInSeconds * FPS)}
  />
);
