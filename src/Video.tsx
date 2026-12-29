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

const GOLD = '#ffd23f';
const BLUE = '#55c7ff';
const WHITE = '#f4f7ff';

const getTimeline = (total: number) => {
  const words = scenes.map(s => s.narration.trim().split(/\s+/).length);
  const sum = words.reduce((a, b) => a + b, 0);
  let done = 0;

  return scenes.map((scene, i) => {
    const from = Math.round(done / sum * total);
    done += words[i];
    const to = Math.round(done / sum * total);
    return {scene, from, duration: to - from};
  });
};

const Wafer = ({frame}: {frame: number}) => (
  <div style={{position: 'relative', width: 570, height: 570}}>
    <div style={{
      position: 'absolute',
      inset: 20,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%,#d7f5ff,#388bbd 48%,#09213e 85%)',
      border: '9px solid #a8e7ff',
      transform: `rotate(${frame * 0.7}deg)`,
      boxShadow: '0 0 65px #48baff77',
    }}/>
    {Array.from({length: 6}, (_, i) => (
      <div key={i} style={{
        position: 'absolute',
        left: 85 + (i % 3) * 130,
        top: 90 + Math.floor(i / 3) * 180,
        width: 100,
        height: 100,
        border: '3px solid #e4faff',
        background: '#ffffff22',
        transform: `rotate(${frame * 0.2}deg)`,
      }}/>
    ))}
    <div style={{
      position: 'absolute',
      top: 250,
      left: 0,
      width: '100%',
      textAlign: 'center',
      fontSize: 34,
      fontWeight: 900,
      color: WHITE,
      textShadow: '0 2px 12px #001',
    }}>SILICON</div>
  </div>
);

const Laser = ({frame}: {frame: number}) => (
  <div style={{position: 'relative', width: 580, height: 650}}>
    <div style={{
      position: 'absolute',
      top: 20,
      left: 100,
      width: 380,
      height: 115,
      border: `4px solid ${BLUE}`,
      borderRadius: 20,
      background: '#142c48',
      color: GOLD,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 34,
      fontWeight: 900,
    }}>UV LIGHT SOURCE</div>
    <div style={{
      position: 'absolute',
      top: 135,
      left: 270,
      width: 14,
      height: 180,
      background: BLUE,
      boxShadow: '0 0 30px 12px #48baff99',
      opacity: 0.4 + Math.abs(Math.sin(frame / 5)) * 0.6,
    }}/>
    <div style={{
      position: 'absolute',
      top: 310,
      left: 70,
      width: 440,
      height: 100,
      border: `5px solid ${GOLD}`,
      borderRadius: 12,
      background: '#25364b',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: WHITE,
      fontSize: 34,
      letterSpacing: 12,
    }}>▦ ▦ ▦ ▦</div>
    <div style={{
      position: 'absolute',
      bottom: 25,
      left: 55,
      width: 470,
      height: 85,
      borderRadius: '50%',
      background: 'linear-gradient(90deg,#15547c,#a8e7ff,#15547c)',
      border: '5px solid #b8eaff',
    }}/>
    <div style={{
      position: 'absolute',
      bottom: 0,
      width: '100%',
      textAlign: 'center',
      color: BLUE,
      fontSize: 27,
    }}>CIRCUIT PATTERN ON WAFER</div>
  </div>
);

const Layers = ({frame}: {frame: number}) => (
  <div style={{width: 570, display: 'flex', flexDirection: 'column', gap: 18}}>
    {['METAL CONNECTIONS', 'INSULATION', 'TRANSISTOR LAYER', 'SILICON BASE'].map((v, i) => (
      <div key={v} style={{
        height: 115,
        borderRadius: 15,
        border: `4px solid ${i === 0 ? GOLD : BLUE}`,
        background: i % 2 ? '#173a59' : '#245577',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: WHITE,
        fontSize: 30,
        fontWeight: 900,
        transform: `translateX(${Math.sin(frame / 10 + i) * 18}px)`,
        boxShadow: '0 8px 22px #0006',
      }}>{v}</div>
    ))}
  </div>
);

const Chip = ({frame}: {frame: number}) => (
  <div style={{textAlign: 'center'}}>
    <div style={{
      width: 480,
      height: 480,
      border: `14px solid ${GOLD}`,
      borderRadius: 42,
      background: 'linear-gradient(135deg,#244767,#071321)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 0 ${35 + Math.sin(frame / 8) * 20}px #ffd23f88`,
      transform: `rotate(${Math.sin(frame / 25) * 2}deg)`,
    }}>
      <div style={{
        width: 260,
        height: 260,
        border: `6px solid ${BLUE}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: WHITE,
        fontSize: 80,
        fontWeight: 900,
      }}>CPU</div>
    </div>
    <div style={{color: BLUE, fontSize: 34, marginTop: 30}}>THE COMPUTER'S BRAIN</div>
  </div>
);

const Transistor = ({frame}: {frame: number}) => {
  const on = Math.sin(frame / 12) > 0;
  return (
    <div style={{width: 570, textAlign: 'center'}}>
      <div style={{fontSize: 34, color: GOLD, marginBottom: 45}}>A TINY ELECTRIC SWITCH</div>
      <div style={{
        height: 190,
        border: `5px solid ${BLUE}`,
        borderRadius: 25,
        background: '#142d49',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
      }}>
        <div style={{width: 115, height: 55, background: BLUE}}/>
        <div style={{
          width: 120,
          height: 130,
          border: `9px solid ${on ? GOLD : '#7890a8'}`,
          background: on ? '#ffd23f55' : '#081321',
          borderRadius: 15,
          boxShadow: on ? '0 0 35px #ffd23f88' : 'none',
        }}/>
        <div style={{width: 115, height: 55, background: BLUE}}/>
      </div>
      <div style={{
        fontSize: 85,
        fontWeight: 900,
        color: on ? GOLD : WHITE,
        marginTop: 45,
      }}>{on ? 'ON = 1' : 'OFF = 0'}</div>
      <div style={{fontSize: 30, color: BLUE}}>Voltage controls the switch</div>
    </div>
  );
};

const Cycle = ({frame}: {frame: number}) => {
  const items = ['FETCH', 'DECODE', 'EXECUTE', 'STORE'];
  const active = Math.floor(frame / 15) % 4;
  return (
    <div style={{width: 570, display: 'flex', flexDirection: 'column', gap: 22}}>
      {items.map((v, i) => (
        <div key={v} style={{
          border: `5px solid ${active === i ? GOLD : '#31506d'}`,
          background: active === i ? '#58491b' : '#101e32',
          borderRadius: 22,
          padding: 30,
          textAlign: 'center',
          color: WHITE,
          fontSize: 43,
          fontWeight: 900,
          transform: active === i ? 'scale(1.06)' : 'scale(1)',
        }}>{v}</div>
      ))}
      <div style={{color: BLUE, fontSize: 28, textAlign: 'center'}}>REPEATS BILLIONS OF TIMES</div>
    </div>
  );
};

const Visual = ({id, frame}: {id: string; frame: number}) => (
  <div style={{
    height: 1040,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  }}>
    {id === 'hook' && <Chip frame={frame}/>}
    {id === 'wafer' && <Wafer frame={frame}/>}
    {id === 'litho' && <Laser frame={frame}/>}
    {id === 'layers' && <Layers frame={frame}/>}
    {id === 'package' && <Chip frame={frame}/>}
    {id === 'transistor' && <Transistor frame={frame}/>}
    {id === 'cycle' && <Cycle frame={frame}/>}
    {id === 'outro' && <Chip frame={frame}/>}
  </div>
);

const SceneView = ({scene, index, duration}: {
  scene: Scene;
  index: number;
  duration: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const exit = interpolate(frame, [duration - 8, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      opacity: enter * exit,
      padding: '70px 45px',
      fontFamily: 'Arial, Helvetica, sans-serif',
      color: WHITE,
    }}>
      <div style={{fontSize: 28, color: GOLD, fontWeight: 800, letterSpacing: 4}}>
        TECH / EXPLAINED • {String(index + 1).padStart(2, '0')}
      </div>
      <div style={{
        fontSize: 65,
        lineHeight: 1.1,
        fontWeight: 900,
        marginTop: 25,
        textAlign: 'center',
      }}>{scene.title}</div>
      <div style={{
        color: BLUE,
        fontSize: 29,
        textAlign: 'center',
        marginTop: 15,
      }}>{scene.subtitle}</div>
      <Visual id={scene.id} frame={frame}/>
      <div style={{
        position: 'absolute',
        bottom: 35,
        left: 45,
        right: 45,
        height: 9,
        background: '#263b52',
        borderRadius: 10,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${frame / duration * 100}%`,
          background: GOLD,
        }}/>
      </div>
    </AbsoluteFill>
  );
};

export const Video = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const timeline = getTimeline(durationInFrames);

  return (
    <AbsoluteFill style={{
      background: 'radial-gradient(circle at 50% 40%,#17263f,#070b14 75%)',
      fontFamily: 'Arial, Helvetica, sans-serif',
    }}>
      <AbsoluteFill style={{
        backgroundImage:
          'linear-gradient(#ffffff0a 2px,transparent 2px),linear-gradient(90deg,#ffffff0a 2px,transparent 2px)',
        backgroundSize: '90px 90px',
        backgroundPosition: `0px ${frame * 0.6}px`,
      }}/>
      {timeline.map(({scene, from, duration}, i) => (
        <Sequence key={scene.id} from={from} durationInFrames={duration}>
          <SceneView scene={scene} index={i} duration={duration}/>
          <Audio src={staticFile('generated/whoosh.wav')} volume={0.25}/>
        </Sequence>
      ))}
      <Audio
        src={staticFile('generated/music.wav')}
        volume={generated.hasNarration ? 0.22 : 0.6}
      />
      {generated.hasNarration ? <Audio src={staticFile('narration.mp3')}/> : null}
    </AbsoluteFill>
  );
};
