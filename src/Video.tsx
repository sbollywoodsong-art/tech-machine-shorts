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
const BLUE = '#48baff';
const WHITE = '#f4f1e8';
const PANEL = '#101e32';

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

const Box = ({children, style = {}}: any) => (
  <div style={{
    background: PANEL,
    border: '2px solid #31506d',
    borderRadius: 22,
    padding: 22,
    color: WHITE,
    ...style,
  }}>
    {children}
  </div>
);

const Wafer = ({frame}: {frame: number}) => (
  <div style={{position: 'relative', width: 440, height: 440}}>
    <div style={{
      position: 'absolute',
      inset: 10,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%, #b8eaff, #2876a8 55%, #102b50)',
      border: '8px solid #8fd3ff',
      transform: `rotate(${frame * 0.4}deg)`,
      boxShadow: '0 0 55px #48baff55',
    }}/>
    {Array.from({length: 5}, (_, i) => (
      <div key={i} style={{
        position: 'absolute',
        left: 65 + i * 55,
        top: 65 + i * 35,
        width: 45,
        height: 45,
        border: '2px solid #d8f5ff',
        background: '#ffffff18',
      }}/>
    ))}
    <div style={{
      position: 'absolute',
      bottom: -65,
      width: '100%',
      textAlign: 'center',
      color: BLUE,
      fontSize: 32,
      fontWeight: 700,
    }}>SILICON WAFER</div>
  </div>
);

const Laser = ({frame}: {frame: number}) => (
  <div style={{position: 'relative', width: 520, height: 480}}>
    <Box style={{position: 'absolute', top: 10, left: 110, width: 300, textAlign: 'center'}}>
      <div style={{fontSize: 27, color: GOLD}}>UV LIGHT SOURCE</div>
      <div style={{fontSize: 65, color: BLUE}}>↓</div>
    </Box>
    <div style={{
      position: 'absolute',
      top: 175,
      left: 120,
      width: 280,
      height: 8,
      background: BLUE,
      boxShadow: '0 0 30px 12px #48baff88',
      opacity: 0.5 + Math.sin(frame / 5) * 0.5,
    }}/>
    <Box style={{position: 'absolute', top: 205, left: 65, width: 390, textAlign: 'center'}}>
      <div style={{fontSize: 28, color: GOLD}}>CIRCUIT MASK</div>
      <div style={{fontSize: 42, letterSpacing: 8}}>▦ ▦ ▦ ▦</div>
    </Box>
    <div style={{
      position: 'absolute',
      bottom: 12,
      left: 70,
      width: 380,
      height: 65,
      borderRadius: '50%',
      background: 'linear-gradient(90deg,#15547c,#8fd3ff,#15547c)',
      border: '4px solid #b8eaff',
      transform: `scaleX(${1 + Math.sin(frame / 8) * 0.03})`,
    }}/>
  </div>
);

const Layers = ({frame}: {frame: number}) => (
  <div style={{width: 500, display: 'flex', flexDirection: 'column', gap: 13}}>
    {['METAL WIRES', 'INSULATION', 'TRANSISTORS', 'SILICON BASE'].map((v, i) => (
      <div key={v} style={{
        height: 75,
        borderRadius: 12,
        border: `3px solid ${i === 0 ? GOLD : BLUE}`,
        background: i % 2 ? '#1a3855' : '#245577',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: WHITE,
        fontSize: 26,
        fontWeight: 800,
        transform: `translateX(${Math.sin(frame / 9 + i) * 15}px)`,
      }}>{v}</div>
    ))}
  </div>
);

const Chip = ({frame}: {frame: number}) => (
  <div style={{textAlign: 'center'}}>
    <div style={{
      width: 350,
      height: 350,
      border: `12px solid ${GOLD}`,
      borderRadius: 35,
      background: 'linear-gradient(135deg,#203b58,#071321)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: `0 0 ${30 + Math.sin(frame / 8) * 15}px #ffd23f66`,
      transform: `rotate(${Math.sin(frame / 30) * 2}deg)`,
    }}>
      <div style={{
        border: '4px solid #8fd3ff',
        padding: 40,
        color: WHITE,
        fontSize: 55,
        fontWeight: 900,
      }}>CPU</div>
    </div>
    <div style={{color: BLUE, fontSize: 30, marginTop: 35}}>TESTED • PACKAGED • READY</div>
  </div>
);

const Transistor = ({frame}: {frame: number}) => {
  const on = Math.sin(frame / 12) > 0;
  return (
    <div style={{width: 500, textAlign: 'center'}}>
      <div style={{fontSize: 32, color: GOLD, marginBottom: 35}}>TRANSISTOR SWITCH</div>
      <div style={{
        height: 150,
        border: '5px solid #8fd3ff',
        borderRadius: 20,
        background: '#152d48',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 30,
      }}>
        <div style={{width: 100, height: 45, background: '#48baff'}}/>
        <div style={{
          width: 100,
          height: 100,
          border: `8px solid ${on ? GOLD : '#7890a8'}`,
          background: on ? '#ffd23f44' : '#081321',
          borderRadius: 12,
        }}/>
        <div style={{width: 100, height: 45, background: '#48baff'}}/>
      </div>
      <div style={{fontSize: 70, fontWeight: 900, color: on ? GOLD : WHITE, marginTop: 35}}>
        {on ? 'ON = 1' : 'OFF = 0'}
      </div>
      <div style={{fontSize: 28, color: BLUE}}>A tiny electrical switch</div>
    </div>
  );
};

const Cycle = ({frame}: {frame: number}) => {
  const items = ['FETCH', 'DECODE', 'EXECUTE', 'STORE'];
  const active = Math.floor(frame / 15) % 4;
  return (
    <div style={{width: 510, display: 'flex', flexDirection: 'column', gap: 20}}>
      {items.map((v, i) => (
        <div key={v} style={{
          border: `4px solid ${active === i ? GOLD : '#31506d'}`,
          background: active === i ? '#58491b' : PANEL,
          borderRadius: 18,
          padding: 25,
          textAlign: 'center',
          color: WHITE,
          fontSize: 38,
          fontWeight: 900,
          transform: active === i ? 'scale(1.06)' : 'scale(1)',
        }}>
          {v}
        </div>
      ))}
      <div style={{color: BLUE, fontSize: 25, textAlign: 'center'}}>CPU INSTRUCTION CYCLE</div>
    </div>
  );
};

const Visual = ({id, frame}: {id: string; frame: number}) => {
  return (
    <div style={{
      height: 790,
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
};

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
      padding: '85px 65px',
      fontFamily: 'Arial, Helvetica, sans-serif',
      color: WHITE,
    }}>
      <div style={{fontSize: 30, color: GOLD, fontWeight: 800, letterSpacing: 5}}>
        TECH / EXPLAINED  •  {String(index + 1).padStart(2, '0')}
      </div>
      <div style={{
        fontSize: 67,
        lineHeight: 1.1,
        fontWeight: 900,
        marginTop: 28,
        textAlign: 'center',
      }}>{scene.title}</div>
      <div style={{
        color: BLUE,
        fontSize: 30,
        textAlign: 'center',
        marginTop: 18,
      }}>{scene.subtitle}</div>

      <Visual id={scene.id} frame={frame}/>

      <div style={{
        height: 7,
        background: '#263b52',
        borderRadius: 10,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${(frame / duration) * 100}%`,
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
      background: 'radial-gradient(circle at 50% 40%, #17263f, #070b14 75%)',
      fontFamily: 'Arial, Helvetica, sans-serif',
    }}>
      <AbsoluteFill style={{
        backgroundImage:
          'linear-gradient(#ffffff0a 2px, transparent 2px), linear-gradient(90deg,#ffffff0a 2px,transparent 2px)',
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
