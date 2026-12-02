import React from "react";
import { Composition } from "remotion";
import "./fonts"; // Inter, Inter Display, JetBrains Mono aus public/fonts (nicht mehr von installierten Schriften abhängig)
import { TextVideo, sceneDurations } from "./TextVideo";
import { TrainVideo, trainDurationFrames } from "./train/TrainVideo";
import { AthanVideo, athanDurationFrames } from "./athan/AthanVideo";
import { Video2D, video2dFrames } from "./athan2d/Video2D";
import { WisoVideo, wisoFrames, WFPS } from "./wiso/WisoVideo";
import { AllVideo, allFrames, AFPS } from "./wiso_all/AllVideo";
import { LernVideo, lernFrames, LFPS } from "./lern/LernVideo";
import { LegeVideo } from "./lern/LegeVideo";
import { PruefVideo } from "./pruef/PruefVideo";
import { MessVideo, messFrames } from "./mess/MessVideo";
import { GestellTex, TEX_SCALE } from "./mess/GestellTex";
import { WhatIfVideo, whatifFrames } from "./whatif/WhatIf";
import { FPS as WFPS2 } from "./whatif/timeline";
import { AnimeVideo, animeFrames } from "./anime/Anime";
import { Pov3DVideo, POV_FPS, POV_FRAMES } from "./pov3d/Pov3D";
import { FukuVideo, FUKU_FPS, FUKU_FRAMES } from "./fuku/Fuku";
import { FutabaVideo, FUTABA_FPS, FUTABA_FRAMES } from "./futaba/Futaba";
import { Futaba2Video, FUTABA2_FPS, FUTABA2_FRAMES } from "./futaba2/Futaba2";
import { Futaba3Video, FUTABA3_FPS, FUTABA3_FRAMES } from "./futaba3/Futaba3";
import { Futaba4Video, FUTABA4_FPS, FUTABA4_FRAMES } from "./futaba4/Futaba4";
import { QissaAdhanVideo, QISSA_FPS, QISSA_FRAMES } from "./qissa_adhan/QissaAdhan";
import { QissaZamzamVideo, ZAMZAM_FPS, ZAMZAM_FRAMES } from "./qissa_zamzam/QissaZamzam";
import { QissaKaabaVideo, KAABA_FPS, KAABA_FRAMES } from "./qissa_kaaba/QissaKaaba";
import { QissaBadrVideo, BADR_FPS, BADR_FRAMES } from "./qissa_badr/QissaBadr";
import { QissaHijraVideo, HIJRA_FPS, HIJRA_FRAMES } from "./qissa_hijra/QissaHijra";
import { FlugVideo, FLUG_FPS, FLUG_FRAMES } from "./flug/Flug";

export const FPS = 30;

export const RemotionRoot: React.FC = () => {
  const total = sceneDurations(FPS).reduce((a, b) => a + b, 0);
  return (
    <>
    <Composition
      id="TextVideo"
      component={TextVideo}
      durationInFrames={total}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Erklaervideo3D"
      component={TrainVideo}
      durationInFrames={trainDurationFrames(FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="ErsterAdhan"
      component={AthanVideo}
      durationInFrames={athanDurationFrames(FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="ErsterAdhan2D"
      component={Video2D}
      durationInFrames={video2dFrames(FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="WisoKB4"
      component={WisoVideo}
      durationInFrames={wisoFrames()}
      fps={WFPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="WisoAlle"
      component={AllVideo}
      durationInFrames={allFrames()}
      fps={AFPS}
      width={1920}
      height={1080}
    />
    {[1, 2, 3, 4].map((kb) => (
      <Composition
        key={kb}
        id={`LernKB${kb}`}
        component={LernVideo}
        defaultProps={{ kb }}
        durationInFrames={lernFrames(kb)}
        fps={LFPS}
        width={1920}
        height={1080}
      />
    ))}
    <Composition
      id="LernGK"
      component={LernVideo}
      defaultProps={{ kb: 5 }}
      durationInFrames={lernFrames(5)}
      fps={LFPS}
      width={1920}
      height={1080}
    />
    <Composition id="LernFuellstand" component={LernVideo} defaultProps={{ kb: 6 }} durationInFrames={lernFrames(6)} fps={LFPS} width={1920} height={1080} />
    <Composition id="FukushimaPOV" component={FukuVideo} durationInFrames={FUKU_FRAMES} fps={FUKU_FPS} width={1080} height={1920} />
    <Composition id="FutabaTest" component={FutabaVideo} durationInFrames={FUTABA_FRAMES} fps={FUTABA_FPS} width={1080} height={1920} />
    <Composition id="FutabaTeil1" component={Futaba2Video} durationInFrames={FUTABA2_FRAMES} fps={FUTABA2_FPS} width={1080} height={1920} />
    <Composition id="FutabaWohnzimmer" component={Futaba3Video} durationInFrames={FUTABA3_FRAMES} fps={FUTABA3_FPS} width={1080} height={1920} />
    <Composition id="FutabaV3" component={Futaba4Video} durationInFrames={FUTABA4_FRAMES} fps={FUTABA4_FPS} width={1080} height={1920} />
    <Composition id="QissaAdhan" component={QissaAdhanVideo} durationInFrames={QISSA_FRAMES} fps={QISSA_FPS} width={1080} height={1920} />
    <Composition id="QissaZamzam" component={QissaZamzamVideo} durationInFrames={ZAMZAM_FRAMES} fps={ZAMZAM_FPS} width={1080} height={1920} />
    <Composition id="QissaKaaba" component={QissaKaabaVideo} durationInFrames={KAABA_FRAMES} fps={KAABA_FPS} width={1080} height={1920} />
    <Composition id="QissaBadr" component={QissaBadrVideo} durationInFrames={BADR_FRAMES} fps={BADR_FPS} width={1080} height={1920} />
    <Composition id="QissaHijra" component={QissaHijraVideo} durationInFrames={HIJRA_FRAMES} fps={HIJRA_FPS} width={1080} height={1920} />
    <Composition id="Flug" component={FlugVideo} durationInFrames={FLUG_FRAMES} fps={FLUG_FPS} width={1080} height={1920} />
    <Composition id="Pov3DProbe" component={Pov3DVideo} durationInFrames={POV_FRAMES} fps={POV_FPS} width={1080} height={1920} />
    <Composition id="AnimeFolge1" component={AnimeVideo} durationInFrames={animeFrames()} fps={30} width={1080} height={1920} />
    <Composition id="WasWaere" component={WhatIfVideo} durationInFrames={whatifFrames()} fps={WFPS2} width={1080} height={1920} />
    <Composition id="MessPOV" component={MessVideo} durationInFrames={messFrames()} fps={LFPS} width={1920} height={1080} />
    <Composition id="GestellTex" component={GestellTex} durationInFrames={1} fps={LFPS} width={960 * TEX_SCALE} height={760 * TEX_SCALE} />
    <Composition id="PruefSim" component={PruefVideo} durationInFrames={lernFrames(7)} fps={LFPS} width={1920} height={1080} />
    <Composition id="LernGK2" component={LegeVideo} durationInFrames={lernFrames(5)} fps={LFPS} width={1920} height={1080} />
    </>
  );
};
