import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import generated from './generated.json';
import {Scene, scenes} from './scenes.config';

const FONT = 'Arial, Helvetica, sans-serif';

const getTimeline = (total: number) => {
  const words = scenes.map((s) => s.narration.trim().split(/\s+/).length);
  const sum = words.reduce((a, b) => a + b, 0);
  let done = 0;

  return scenes.map((scene, i) => {
    const from = Math.round((done / sum) * total);
    done += words[i];
    const to = Math.round((done / sum) * total);

    return {scene, from, duration: to - from};
  });
};

const TitleCard = ({
  scene,
  index,
  duration,
}: {
  scene: Scene;
  index: number;
  duration: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: {damping: 200},
  });

  const exit = interpolate(
    frame,
    [duration - 8, duration],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const zoom = interpolate(frame, [0, duration], [1, 1.08]);

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        transform: `scale(${zoom})`,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 90,
        fontFamily: FONT,
      }}
    >
      <div style={{color: '#ffd23f', fontSize: 44, fontWeight: 700, letterSpacing: 8}}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div
        style={{
          color: '#f4f1e8',
          fontSize: 104,
          lineHeight: 1.05,
          fontWeight: 900,
          margin: '30px 0',
          transform: `translateY(${(1 - enter) * 60}px)`,
        }}
      >
        {scene.title}
      </div>

      <div style={{height: 10, width: enter * 320, background: '#ffd23f'}} />

      <div style={{color: '#8fd3ff', fontSize: 46, marginTop: 40}}>
        {scene.subtitle}
      </div>
    </AbsoluteFill>
  );
};

export const Video = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const timeline = getTimeline(durationInFrames);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 40%, #17263f, #070b14 75%)',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(#ffffff0d 2px, transparent 2px), linear-gradient(90deg, #ffffff0d 2px, transparent 2px)',
          backgroundSize: '90px 90px',
          backgroundPosition: `0px ${frame * 0.6}px`,
        }}
      />

      {timeline.map(({scene, from, duration}, i) => (
        <Sequence key={scene.id} from={from} durationInFrames={duration}>
          <TitleCard scene={scene} index={i} duration={duration} />
          <Audio src={staticFile('generated/whoosh.wav')} volume={0.35} />
        </Sequence>
      ))}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: 12,
          width: `${(frame / durationInFrames) * 100}%`,
          background: '#ffd23f',
        }}
      />

      <Audio
        src={staticFile('generated/music.wav')}
        volume={generated.hasNarration ? 0.22 : 0.6}
      />

      {generated.hasNarration ? (
        <Audio src={staticFile('narration.mp3')} />
      ) : null}
    </AbsoluteFill>
  );
};
