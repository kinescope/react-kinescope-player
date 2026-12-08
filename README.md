[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://kinescope.io/)

<h1 align="center">React Kinescope Player</h1>

## Installation

Using npm:

```sh
npm install @kinescope/react-kinescope-player --save
```

Using yarn:

```sh
yarn add @kinescope/react-kinescope-player
```

## Getting Started

### Basic usage
```jsx
import React from 'react'
import KinescopePlayer from '@kinescope/react-kinescope-player';

function Player() {
  return (
    <KinescopePlayer videoId="00000000" />
  )
}

export default Player;
```

### Events
```jsx
functions onTimeUpdate({currentTime}){
    ...
}

<KinescopePlayer videoId="00000000" onTimeUpdate={onTimeUpdate} />
```

### Methods
```jsx
let playerRef = React.createRef();

<KinescopePlayer ref={playerRef} videoId="00000000" />

functions handleMuteClick(){
    playerRef.current.mute();
}

<button onClick={handleMuteClick}>Mute</button>
```

### Next.js
```jsx
import dynamic from 'next/dynamic'
const KinescopePlayer = dynamic(import('@kinescope/react-kinescope-player'), { ssr: false });

function Player() {
	return (
		<KinescopePlayer videoId="00000000" />
	)
}

export default Player;
```

## Props
<table>
  <tr>
    <th>Prop</th>
    <th>Type</th>
    <th>Default</th>
    <th>Required</th>
  </tr>
  <tr>
      <td>videoId</td>
      <td>string | string[]</td>
      <td>No</td>
      <td>Yes</td>
  </tr>
  <tr>
      <td>className</td>
      <td>string</td>
      <td>No</td>
      <td>No</td>
  </tr>  
  <tr>
      <td>query</td>
      <td><a href="#query">Query</a></td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>style</td>
      <td>any</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>preload</td>
      <td>boolean | 'none' | 'metadata' | 'auto'</td>
      <td>false</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>title</td>
      <td>string</td>
      <td>No</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>subtitle</td>
      <td>string</td>
      <td>No</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>poster</td>
      <td>string | <a href="#poster">Poster</a></td>
      <td>No</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>startTime</td>
      <td>number — start time, s</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>quality</td>
      <td>number | 'auto' — initial quality</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>qualityLabels</td>
      <td>Record&lt;number, string | {label: string; q?: number}&gt; — quality names in the menu</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>audioTrack</td>
      <td>string — initial audio track</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>audioTrackLabels</td>
      <td>Record&lt;string, string&gt; — audio track names in the menu</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>files</td>
      <td><a href="#files">Files</a> — additional materials for download</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>ad</td>
      <td><a href="#ad">Ad</a></td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>intro</td>
      <td>{adTag: string; buttonText?: string; buttonUrl?: string} — experimental, intro video before the content</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>chapters</td>
      <td><a href="#chapter">Chapter</a>[]</td>
      <td>No</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>vtt</td>
      <td><a href="#vtt">Vtt</a>[]</td>
      <td>No</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>width</td>
      <td>number | string</td>
      <td>100%</td>
      <td>No</td>
  </tr>
  <tr>
      <td>height</td>
      <td>number | string</td>
      <td>100%</td>
      <td>No</td>
  </tr>
  <tr>
      <td>autoPlay</td>
      <td>boolean | 'viewable' | 'hover' (experimental)</td>
      <td>false</td>
      <td>No</td>
  </tr>
  <tr>
      <td>autoPause</td>
      <td>boolean | 'reset'</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>loop</td>
      <td>boolean</td>
      <td>false</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playsInline</td>
      <td>boolean</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>muted</td>
      <td>boolean</td>
      <td>false</td>
      <td>No</td>
  </tr>
  <tr>
      <td>volume</td>
      <td>number — from 0 to 1</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playbackRate</td>
      <td>number — 1 is the normal speed</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>keyboard</td>
      <td>boolean | {seek?: boolean} — keyboard control</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>fullscreenFallback</td>
      <td>'video' | 'pseudo' — fullscreen mode if the browser does not support fullscreen for elements</td>
      <td>'video'</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playback</td>
      <td>'normal' | 'visible' — experimental, 'visible' pauses the playback while the player is out of the viewport</td>
      <td>'normal'</td>
      <td>No</td>
  </tr>
  <tr>
      <td>maxAbrQuality</td>
      <td>number — experimental, max quality of the automatic selection</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>screenWakeLock</td>
      <td>boolean — experimental, keep the screen on during the playback</td>
      <td>true in the mobile mode</td>
      <td>No</td>
  </tr>
  <tr>
      <td>language</td>
      <td>'ru' | 'en' | 'es' | 'pt' | 'pt-BR' | 'ar' | 'de' | 'fr' | 'it' | 'ja' | 'ko' | 'zh' | 'zh-TW'</td>
      <td>auto</td>
      <td>No</td>
  </tr>  
  <tr>
      <td>controls</td>
      <td>boolean</td>
      <td>true</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>mainPlayButton</td>
      <td>boolean</td>
      <td>true</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>playbackRateButton</td>
      <td>boolean</td>
      <td>false</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>transparent</td>
      <td>boolean — transparent player background, <code>false</code> makes it black</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>showTitle</td>
      <td>boolean — show the title and the subtitle (<code>ui.title</code>)</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>showTime</td>
      <td>boolean — show the current time and the duration (<code>ui.time</code>)</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>branding</td>
      <td>{imageUrl: string; title?: string; url?: string} — logo</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playbackRates</td>
      <td>number[] | boolean — playback rates in the settings menu, <code>false</code> or <code>[]</code> hides the selection</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>buttonsBar, progressBar, chapterTitle, playButton, volumeButton, settingsButton, subtitlesButton, audioTracksButton, chaptersButton, attachmentsButton, playlistButton, autoSwitchButton, liveButton, pipButton, airplayButton, chromecastButton</td>
      <td>boolean — show the control</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>previousButton, nextButton, fullscreenButton</td>
      <td>boolean | 'force'</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>chatButton</td>
      <td>boolean | 'fullscreen'</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playSoundButton</td>
      <td>boolean — experimental, muted autoplay indicator button</td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>screenshotButton, transcriptionButton</td>
      <td>boolean — experimental</td>
      <td>false</td>
      <td>No</td>
  </tr>
  <tr>
      <td>textTrack</td>
      <td>boolean | string | {variant?: 'classic' | 'rollup'}</td>
      <td>true</td>
      <td>No</td>
  </tr> 
  <tr>
      <td>externalId</td>
      <td>string</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>googleAnalytics</td>
      <td>boolean | string | <a href="#googleAnalytics">GoogleAnalytics</a> — experimental, send player events to Google Analytics 4; a string is <code>measurementId</code></td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>yandexMetrics</td>
      <td>string | number | <a href="#yandexMetrics">YandexMetrics</a> — experimental, send player events to Yandex Metrica; a string or a number is <code>counterId</code></td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>actionOverrides</td>
      <td>{fullscreen?, screenshot?, transcription?, previous?, next?, chapterTitle?: 'default' | 'event'} — experimental, emit an event (<code>onFullscreenActionPerformed</code>, …) instead of the button's action</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>drmAuthToken</td>
      <td>string</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>callToAction</td>
      <td><a href="#callToAction">CallToAction</a>[]</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>bookmarks</td>
      <td><a href="#bookmark">Bookmark</a>[]</td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>watermark</td>
      <td><a href="#watermark">Watermark</a></td>
      <td>No</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playlistOptions</td>
      <td><a href="#PlaylistOptions">PlaylistOptions</a></td>
      <td>No</td>
      <td>No</td>
  </tr>   
  <tr>
      <td>theme</td>
      <td><a href="#theme">Theme</a></td>
      <td>No</td>
      <td>No</td>
  </tr>  
  <tr>
      <td>localStorage</td>
      <td><a href="#localStorage">LocalStorage</a></td>
      <td>true</td>
      <td>No</td>
  </tr>
  <tr>
      <td>createTimeout</td>
      <td>number (ms) — total player creation timeout</td>
      <td>30000 (IFrame API default)</td>
      <td>No</td>
  </tr>
  <tr>
      <td>attemptTimeout</td>
      <td>number (ms) — timeout of a single connection attempt, IFrame API &gt;= 2.201.0</td>
      <td>15000 (IFrame API default)</td>
      <td>No</td>
  </tr>
  <tr>
      <td>errorScreen</td>
      <td>boolean — show the error screen with the "Retry" button if the player fails to load</td>
      <td>true (IFrame API default)</td>
      <td>No</td>
  </tr>
  <tr>
      <td>playerScriptUrl</td>
      <td>string — IFrame API script URL. The first player on the page that loads the script defines it</td>
      <td>https://player.kinescope.io/latest/iframe.player.js</td>
      <td>No</td>
  </tr>
</table>

`CSSProperties` below is a React-style style object: `{backgroundColor: '#000', fontSize: 14}`.

##### Chapter
```ts
type Chapter = {
	position: number;
	title: string;
};
```

##### Query
```ts
type QueryTypes = {
    seek?: number;
    duration?: number;
    playerId?: string;
};
```

##### LocalStorage
```ts
type LocalStorageScope = 'item' | 'global' | boolean;

type LocalStorage = boolean | {
	quality?: LocalStorageScope;
	textTrack?: LocalStorageScope;
	audioTrack?: LocalStorageScope;
	time?: boolean | 'item' | 'playlist' | {min: number; scope: 'item' | 'playlist'};
	playbackRate?: boolean;
	volume?: boolean;
	playlist?: boolean | {autoSwitch: boolean; initialItem: boolean};
	storage?: 'local' | 'session';
};
```

##### Poster
```ts
type Poster = string | {
	src: string;
	/** Low quality image shown while the main one is loading. */
	src0?: string;
	crossOrigin?: 'anonymous' | 'use-credentials';
};
```

##### Files
```ts
type FileItem = {name: string; url: string; size?: number};

type Files = {
	list: (FileItem | {name: string; items: FileItem[]})[];
	archiveUrl?: string;
};
```

##### Ad
```ts
type AdItem = ({adTagUrl: string | string[]} | {adTag: string | string[]} | {yaOptions: object}) & {
	id?: string;
};

type Ad =
	| AdItem
	| (AdItem & {
			trigger?: {percentages?: number[]; timePoints?: number[]; interval?: number};
	  })[];
```

##### GoogleAnalytics
```ts
type GoogleAnalytics = {
	measurementId?: string;
	/** Defaults to all: ['play', 'ended']. */
	events?: ('play' | 'ended')[];
	trigger?: {percentages?: number[]; timePoints?: number[]};
};
```

##### YandexMetrics
```ts
type YandexMetrics = {
	counterId: string | number;
	/** Defaults to all: ['play', 'ended']. */
	events?: ('play' | 'ended')[];
	trigger?: {percentages?: number[]; timePoints?: number[]};
};
```

##### vtt
```ts
type Vtt = {
	label: string;
	src: string;
	srcLang: string;
};
```

##### CallToAction
```ts
type CallToAction = {
	id?: string;
	title?: string;
	description?: string;
	skippable?: boolean;
	button: {
		text: string;
		url?: string;
		style?: CSSProperties;
	};
	trigger: {
		percentages?: number[];
		timePoints?: number[];
		pause?: boolean;
	};
};
```

##### Bookmark
```ts
type Bookmark = {
	id: string;
	time: number;
	title?: string;
	style?: CSSProperties;
};
```

##### Watermark
```ts
type Watermark =
	| string
	| {
	text: string;
	mode?: WatermarkModeTypes;
	scale?: number;
	displayTimeout?: number | { visible: number; hidden: number };
};
```

##### PlaylistOptions
```ts
type PlaylistOptions = {
	autoSwitch?: boolean;
	/** Playlist item ID or path (indices). */
	initialItem?: string | number[];
	loop?: boolean;
};
```

##### Theme
```ts
type Theme = {
	subtitles?: {
		/** Base font size in em. */
		textScale?: number;
		textAlign?: 'left' | 'center' | 'auto';
		textLength?: 'auto' | number;
		textColor?: string;
		backgroundColor?: string;
		backgroundOpacity?: number;
		rollup?: {rows?: number; transitionDuration?: number};
	};
	watermark?: {default?: CSSProperties; random?: CSSProperties; stripes?: CSSProperties};
	colors?: {
		/** Player color, e.g. #4caf50. */
		primary?: string;
		primaryDark?: string;
		primaryLight?: string;
		accent?: string;
		spinner?: string;
		hidden?: string;
		overlay?: string;
	};
};
```

Full type definitions: [`@kinescope/player-iframe-api-loader`](https://github.com/kinescope/player-iframe-api-loader) (`types/global.d.ts`), exported from this package as `PosterTypes`, `FilesTypes`, `AdTypes`, `ThemeTypes`, … .

## Events
<table>
  <tr>
    <th>Event</th>
    <th>Data</th>
  </tr>
  <tr>
      <td>onJSLoad</td>
      <td>No</td>
  </tr>
  <tr>
      <td>onJSLoadError</td>
      <td>JSLoadError (Event | Error) — IFrame API script failed to load: 3 attempts, each fails on a network error or after 15 s without an answer. Every mounted player waiting for the script gets it; the next mounted player loads the script again</td>
  </tr>
  <tr>
      <td>onInit</td>
      <td>
        playerId: string;
      </td>
  </tr>
  <tr>
      <td>onInitError</td>
      <td>Error — player creation failed. Not called for a creation superseded by a newer one (props change) or after unmount</td>
  </tr>
  <tr>
      <td>onLoadStart</td>
      <td>No</td>
  </tr>
  <tr>
      <td>onLoaded</td>
      <td>
        currentTime: number;<br/>
        duration: number;<br/>
        quality: VideoQuality;<br/>
        audioTrack: string | undefined;
      </td>
  </tr>
  <tr>
      <td>onReady</td>
      <td>Deprecated, use <code>onLoaded</code>. Same data</td>
  </tr>
  <tr>
      <td>onQualityChanged</td>
      <td>
        	quality: VideoQuality;<br/>
        	auto: boolean;
      </td>
  </tr>
  <tr>
      <td>onCurrentTrackChanged</td>
      <td>
        	item: {id?: string};
      </td>
  </tr>
  <tr>
      <td>onSeekChapter</td>
      <td>
        	position: number;
      </td>
  </tr>
  <tr>
      <td>onSizeChanged</td>
      <td>
            width: number;<br/>
            height: number;
      </td>
  </tr>
  <tr>
      <td>onPlay</td>
      <td>suspended: boolean;<br/>replay: boolean;</td>
  </tr>

  <tr>
      <td>onPlaying</td>
      <td>No</td>
  </tr>
  <tr>
      <td>onWaiting</td>
      <td>No</td>
  </tr>
  <tr>
      <td>onPause</td>
      <td>ended: boolean;<br/>suspended: boolean;</td>
  </tr>

  <tr>
      <td>onEnded</td>
      <td>No</td>
  </tr>
  <tr>
      <td>onTimeUpdate</td>
      <td>currentTime: number;<br/>duration: number;<br/>percent: number;<br/>ended: boolean;</td>
  </tr>
  <tr>
      <td>onProgress</td>
      <td>bufferedTime: number;<br/>duration: number;</td>
  </tr>
  <tr>
      <td>onDurationChange</td>
      <td>duration: number;</td>
  </tr>
  <tr>
      <td>onVolumeChange</td>
      <td>
        muted: boolean;<br/>
        volume: number;
      </td>
  </tr>
  <tr>
      <td>onPlaybackRateChange</td>
      <td>playbackRate: number;</td>
  </tr>
  <tr>
      <td>onSeeking</td>
      <td>currentTime: number;</td>
  </tr>
  <tr>
      <td>onSeeked</td>
      <td>currentTime: number;</td>
  </tr>

  <tr>
      <td>onFullscreenChange</td>
      <td>
        isFullscreen: boolean;<br/>
        type: 'video' | 'pseudo' | 'native';
      </td>
  </tr>  
  <tr>
      <td>onPipChange</td>
      <td>
        isPip: boolean;
      </td>
  </tr>
  <tr>
      <td>onCallAction</td>
      <td>
        id: string;
      </td>
  </tr>
  <tr>
      <td>onCallBookmark</td>
      <td>
        id: string;<br/>
        time: number;
      </td>
  </tr>
  <tr>
      <td>onAdBreakStateChanged</td>
      <td>active: boolean; — experimental</td>
  </tr>
  <tr>
      <td>onControlBarVisibilityChanged</td>
      <td>visible: boolean; — experimental</td>
  </tr>
  <tr>
      <td>onFullscreenActionPerformed, onScreenshotActionPerformed, onTranscriptionActionPerformed, onNextActionPerformed, onPreviousActionPerformed, onChapterTitleActionPerformed</td>
      <td>No — experimental, with the matching <code>actionOverrides</code> set to <code>'event'</code></td>
  </tr>
  <tr>
      <td>onError</td>
      <td>
        error: unknown;<br/>
        type?: string;<br/>
        code?: string;<br/>
        severity?: 'fatal' | 'warning' | 'info';<br/>
        …
      </td>
  </tr>
  <tr>
      <td>onUnsupported</td>
      <td>Same as <code>onError</code>. Playback is impossible in this environment (no codec, CDM, …); <code>onError</code> is not called then</td>
  </tr>
  <tr>
      <td>onDestroy</td>
      <td>No</td>
  </tr>
</table>

## Methods
<table>
  <tr>
    <th>Method</th>
    <th>Params</th>
    <th>Result</th>
  </tr>
  <tr>
      <td>isPaused</td>
      <td>No</td>
      <td>Promise&lt;boolean&gt;</td>
  </tr>
  <tr>
      <td>isEnded</td>
      <td>No</td>
      <td>Promise&lt;boolean&gt;</td>
  </tr>
  <tr>
      <td>play</td>
      <td>(options?: {allowMuted?: boolean})</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>pause</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>stop</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>getCurrentTime</td>
      <td>No</td>
      <td>Promise&lt;number&gt;</td>
  </tr>
  <tr>
      <td>getDuration</td>
      <td>No</td>
      <td>Promise&lt;number&gt;</td>
  </tr>
  <tr>
      <td>seekTo</td>
      <td>(time: number)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>isMuted</td>
      <td>No</td>
      <td>Promise&lt;boolean&gt;</td>
  </tr>
  <tr>
      <td>mute</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>unmute</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>getVolume</td>
      <td>No</td>
      <td>Promise&lt;number&gt;</td>
  </tr>
  <tr>
      <td>setVolume</td>
      <td>(value: number)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>getPlaybackRate</td>
      <td>No</td>
      <td>Promise&lt;number&gt;</td>
  </tr>
  <tr>
      <td>setPlaybackRate</td>
      <td>(value: number)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>getVideoQualityList</td>
      <td>No</td>
      <td>Promise&lt;VideoQuality[]&gt;</td>
  </tr>
  <tr>
      <td>getVideoQuality</td>
      <td>No</td>
      <td>Promise&lt;VideoQuality&gt;</td>
  </tr>
  <tr>
      <td>setVideoQuality</td>
      <td>(quality: VideoQuality)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>enableTextTrack</td>
      <td>(lang?: string)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>disableTextTrack</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>closeCTA</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>isFullscreen</td>
      <td>No</td>
      <td>Promise&lt;boolean&gt;</td>
  </tr>
  <tr>
      <td>setFullscreen</td>
      <td>(fullscreen: boolean)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>isPip</td>
      <td>No</td>
      <td>Promise&lt;boolean&gt;</td>
  </tr>
  <tr>
      <td>setPip</td>
      <td>(pip: boolean)</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>getPlaylistItem</td>
      <td>(pathOrId?: number[] | string)</td>
      <td>Promise&lt;{id: string | undefined} | undefined&gt;</td>
  </tr>
  <tr>
      <td>getPlaylistSnapshot</td>
      <td>No</td>
      <td>Promise&lt;PlaylistItemOptions[]&gt;</td>
  </tr>
  <tr>
      <td>getChapters</td>
      <td>(pathOrId?: number[] | string)</td>
      <td>Promise&lt;<a href="#chapter">Chapter</a>[]&gt;</td>
  </tr>
  <tr>
      <td>switchTo</td>
      <td>(pathOrId: number[] | string, options?: {autoPlay?: boolean; time?: number})</td>
       <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>next</td>
       <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>previous</td>
      <td>No</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>airPlayPrompt</td>
      <td>No — experimental</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
  <tr>
      <td>castPrompt</td>
      <td>No — experimental</td>
      <td>Promise&lt;void&gt;</td>
  </tr>
</table>
