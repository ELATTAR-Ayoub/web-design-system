import {
  AudioPlayer,
  AudioPlayerControlBar,
  AudioPlayerDurationDisplay,
  AudioPlayerElement,
  AudioPlayerMuteButton,
  AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton,
  AudioPlayerSeekForwardButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerVolumeRange,
} from "@/components/ai-elements/audio-player";
import { Panel, StateCell, StateGrid } from "@/components/ds/kit";

import { SAMPLE_AUDIO_SRC } from "./audio-sample";

/** The player sits on a muted ground, as it does in a reply. */
const PLAYER_GROUND = "w-full rounded-lg bg-muted p-2";

const BROKEN_AUDIO_SRC = "data:audio/mpeg;base64,AA==";

export function AudioPlayerPreview() {
  return (
    <Panel label="AudioPlayer" note="inline one-second tone">
      <div className={PLAYER_GROUND}>
        <AudioPlayer>
          <AudioPlayerElement preload="metadata" src={SAMPLE_AUDIO_SRC} />
          <AudioPlayerControlBar>
            <AudioPlayerPlayButton />
            <AudioPlayerSeekBackwardButton />
            <AudioPlayerSeekForwardButton />
            <AudioPlayerTimeDisplay />
            <AudioPlayerTimeRange />
            <AudioPlayerDurationDisplay />
            <AudioPlayerMuteButton />
            <AudioPlayerVolumeRange />
          </AudioPlayerControlBar>
        </AudioPlayer>
      </div>
    </Panel>
  );
}

export function AudioPlayerStateGrid() {
  return (
    <StateGrid cols={3}>
      <StateCell label="rest" note="paused at 0:00">
        <div className={PLAYER_GROUND}>
          <AudioPlayer>
            <AudioPlayerElement preload="metadata" src={SAMPLE_AUDIO_SRC} />
            <AudioPlayerControlBar>
              <AudioPlayerPlayButton />
              <AudioPlayerTimeDisplay />
              <AudioPlayerTimeRange />
              <AudioPlayerDurationDisplay />
              <AudioPlayerMuteButton />
            </AudioPlayerControlBar>
          </AudioPlayer>
        </div>
      </StateCell>
      <StateCell label="error" note="the source fails · message and Try again">
        <div className={PLAYER_GROUND}>
          <AudioPlayer>
            {/* A data URL that is not audio: the element fires error on load. */}
            <AudioPlayerElement preload="metadata" src={BROKEN_AUDIO_SRC} />
            <AudioPlayerControlBar>
              <AudioPlayerPlayButton />
              <AudioPlayerTimeRange />
            </AudioPlayerControlBar>
          </AudioPlayer>
        </div>
      </StateCell>
      <StateCell label="minimal" note="play and scrub only">
        <div className={PLAYER_GROUND}>
          <AudioPlayer>
            <AudioPlayerElement preload="metadata" src={SAMPLE_AUDIO_SRC} />
            <AudioPlayerControlBar>
              <AudioPlayerPlayButton />
              <AudioPlayerTimeRange />
            </AudioPlayerControlBar>
          </AudioPlayer>
        </div>
      </StateCell>
    </StateGrid>
  );
}
