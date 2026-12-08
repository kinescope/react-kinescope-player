/// <reference types="@kinescope/player-iframe-api-loader" preserve="true" />
import React, { Component } from 'react';
import { JSLoadError } from './loader';
import Api = Kinescope.IframePlayer;
type BehaviorTypes = NonNullable<Api.CreateOptions['behavior']>;
type UITypes = NonNullable<Api.CreateOptions['ui']>;
type SettingsTypes = NonNullable<Api.CreateOptions['settings']>;
type EventData<K extends keyof Api.Player.Events> = Api.Player.EventMap[Api.Player.Events[K]];
type PreloadTypes = BehaviorTypes['preload'];
export type VttTypes = NonNullable<Api.PlaylistItemOptions['vtt']>[number];
export type WatermarkTypes = NonNullable<UITypes['watermark']>;
export type ThemeTypes = NonNullable<Api.CreateOptions['theme']>;
export type ChapterTypes = NonNullable<Api.PlaylistItemOptions['chapters']>[number];
export type CallToActionTypes = NonNullable<Api.PlaylistItemOptions['cta']>[number];
export type BookmarkTypes = NonNullable<Api.PlaylistItemOptions['bookmarks']>[number];
export type PlaylistOptionsTypes = NonNullable<Api.PlaylistOptions>;
export type LocalStorageTypes = BehaviorTypes['localStorage'];
export type PosterTypes = NonNullable<Api.PlaylistItemOptions['poster']>;
export type QualityLabelsTypes = NonNullable<Api.PlaylistItemOptions['qualityLabels']>;
export type FilesTypes = NonNullable<Api.PlaylistItemOptions['files']>;
export type AdTypes = NonNullable<Api.PlaylistItemOptions['ad']>;
export type IntroTypes = NonNullable<Api.PlaylistItemOptions['intro']>;
export type TextTrackTypes = NonNullable<BehaviorTypes['textTrack']>;
export type KeyboardTypes = NonNullable<BehaviorTypes['keyboard']>;
export type LanguageTypes = NonNullable<UITypes['language']>;
export type BrandingTypes = NonNullable<UITypes['branding']>;
export type GoogleAnalyticsTypes = NonNullable<SettingsTypes['googleAnalytics']>;
export type YandexMetricsTypes = NonNullable<SettingsTypes['yandexMetrics']>;
export type ActionOverridesTypes = NonNullable<SettingsTypes['actionOverrides']>;
export type VideoQualityTypes = Api.VideoQuality;
export type PlaylistPathTypes = Api.PlaylistPath;
export type PlayOptionsTypes = Api.PlayOptions;
export type SwitchToOptionsTypes = Api.SwitchToOptions;
export type EventInitTypes = {
    playerId: string;
};
export type EventLoadedTypes = EventData<'Loaded'>;
export type EventReadyTypes = EventData<'Ready'>;
export type EventQualityChangedTypes = EventData<'QualityChanged'>;
export type EventCurrentTrackChangedTypes = EventData<'CurrentTrackChanged'>;
export type EventSeekChapterTypes = EventData<'SeekChapter'>;
export type EventDurationChangeTypes = EventData<'DurationChange'>;
export type EventProgressTypes = EventData<'Progress'>;
export type EventTimeUpdateTypes = EventData<'TimeUpdate'>;
export type EventVolumeChangeTypes = EventData<'VolumeChange'>;
export type EventPlaybackRateChangeTypes = EventData<'PlaybackRateChange'>;
export type EventPipChangeTypes = EventData<'PipChange'>;
export type EventSizeChangedTypes = EventData<'SizeChanged'>;
export type EventFullscreenChangeTypes = EventData<'FullscreenChange'>;
export type EventCallActionTypes = EventData<'CallAction'>;
export type EventCallBookmarkTypes = EventData<'CallBookmark'>;
export type EventPlayTypes = EventData<'Play'>;
export type EventPauseTypes = EventData<'Pause'>;
export type EventSeekingTypes = EventData<'Seeking'>;
export type EventSeekedTypes = EventData<'Seeked'>;
export type EventAdBreakStateChangedTypes = EventData<'AdBreakStateChanged'>;
export type EventControlBarVisibilityChangedTypes = EventData<'ControlBarVisibilityChanged'>;
export type EventErrorTypes = EventData<'Error'>;
export type EventUnsupportedTypes = EventData<'Unsupported'>;
export type { JSLoadError };
export type QueryTypes = {
    seek?: number;
    duration?: number;
    playerId?: string;
};
export type PlayerPropsTypes = {
    videoId: string | string[];
    query?: QueryTypes;
    className?: string;
    style?: any;
    onJSLoad?: () => void;
    /**
     * IFrame API script failed to load (after retries).
     * Every player waiting for the script gets this callback.
     */
    onJSLoadError?: (error: JSLoadError) => void;
    /** IFrame API script URL. Defaults to `https://player.kinescope.io/latest/iframe.player.js`. */
    playerScriptUrl?: string;
    /** Total player creation timeout, ms. IFrame API defaults to 30000. */
    createTimeout?: number;
    /** Timeout of a single connection attempt, ms. IFrame API >= 2.201.0, defaults to 15000. */
    attemptTimeout?: number;
    /** Show the error screen with the "Retry" button when the player fails to load. Defaults to `true`. */
    errorScreen?: boolean;
    title?: string;
    subtitle?: string;
    poster?: PosterTypes;
    /** Start time, s. */
    startTime?: number;
    /** Initial video quality. */
    quality?: VideoQualityTypes;
    /** Quality names in the quality menu. */
    qualityLabels?: QualityLabelsTypes;
    /** Initial audio track. */
    audioTrack?: string;
    /** Audio track names in the audio track menu. */
    audioTrackLabels?: Record<string, string>;
    chapters?: ChapterTypes[];
    vtt?: VttTypes[];
    /** Additional materials for download. */
    files?: FilesTypes;
    drmAuthToken?: string;
    callToAction?: CallToActionTypes[];
    bookmarks?: BookmarkTypes[];
    ad?: AdTypes;
    /** @experimental Intro video from the catalog (not an ad), played before the content. */
    intro?: IntroTypes;
    width?: number | string;
    height?: number | string;
    /**
     * - `viewable` - start when the player gets into the viewport.
     * - `hover` (experimental) - play while the pointer is over the player, until the first click.
     */
    autoPlay?: BehaviorTypes['autoPlay'];
    autoPause?: boolean | 'reset';
    loop?: boolean;
    playsInline?: boolean;
    preload?: PreloadTypes;
    muted?: boolean;
    /** Volume from 0 to 1. */
    volume?: number;
    /** Playback rate, 1 is the normal speed. */
    playbackRate?: number;
    /**
     * Whether to include subtitles when loading the video.
     * - `true` - auto-select in the following order: in the browser language, in the player language, first in the list.
     * - `string` - enable the track with the specified language.
     */
    textTrack?: TextTrackTypes;
    /** Keyboard control. Defaults to `true`. */
    keyboard?: KeyboardTypes;
    /** Fullscreen mode if the browser does not support fullscreen for elements. Defaults to `video`. */
    fullscreenFallback?: BehaviorTypes['fullscreenFallback'];
    /** @experimental `visible` - pause the playback while the player is out of the viewport. */
    playback?: BehaviorTypes['playback'];
    /** @experimental Max quality of the automatic selection. */
    maxAbrQuality?: number;
    /** @experimental Keep the screen on during the playback. Defaults to `true` in the mobile mode. */
    screenWakeLock?: boolean;
    localStorage?: LocalStorageTypes;
    playlistOptions?: PlaylistOptionsTypes;
    language?: LanguageTypes;
    controls?: boolean;
    mainPlayButton?: boolean;
    /** Show the title and the subtitle. Defaults to `true`. */
    showTitle?: boolean;
    /** Show the current time and the duration. Defaults to `true`. */
    showTime?: boolean;
    /** Transparent player background. Defaults to `true`, `false` makes it black. */
    transparent?: boolean;
    /** Logo. */
    branding?: BrandingTypes;
    /** Playback rates in the settings menu. `false` or `[]` hides the playback rate selection. */
    playbackRates?: readonly number[] | boolean;
    buttonsBar?: boolean;
    progressBar?: boolean;
    chapterTitle?: boolean;
    playButton?: boolean;
    volumeButton?: boolean;
    settingsButton?: boolean;
    subtitlesButton?: boolean;
    audioTracksButton?: boolean;
    chaptersButton?: boolean;
    attachmentsButton?: boolean;
    playlistButton?: boolean;
    autoSwitchButton?: boolean;
    previousButton?: boolean | 'force';
    nextButton?: boolean | 'force';
    liveButton?: boolean;
    pipButton?: boolean;
    airplayButton?: boolean;
    chromecastButton?: boolean;
    chatButton?: boolean | 'fullscreen';
    playbackRateButton?: boolean;
    fullscreenButton?: boolean | 'force';
    /** @experimental Muted autoplay indicator button. Defaults to `true`. */
    playSoundButton?: boolean;
    /** @experimental */
    screenshotButton?: boolean;
    /** @experimental */
    transcriptionButton?: boolean;
    watermark?: WatermarkTypes;
    theme?: ThemeTypes;
    externalId?: string;
    /** @experimental Send player events to Google Analytics 4. */
    googleAnalytics?: GoogleAnalyticsTypes;
    /** @experimental Send player events to Yandex Metrica. */
    yandexMetrics?: YandexMetricsTypes;
    /** @experimental Emit an event (`onFullscreenActionPerformed`, …) instead of the button's built-in action. */
    actionOverrides?: ActionOverridesTypes;
    onInit?: (data: EventInitTypes) => void;
    onInitError?: (error: Error) => void;
    onLoadStart?: () => void;
    onLoaded?: (data: EventLoadedTypes) => void;
    /** @deprecated Use `onLoaded`. */
    onReady?: (data: EventReadyTypes) => void;
    onQualityChanged?: (data: EventQualityChangedTypes) => void;
    onCurrentTrackChanged?: (data: EventCurrentTrackChangedTypes) => void;
    onSeekChapter?: (data: EventSeekChapterTypes) => void;
    onSizeChanged?: (data: EventSizeChangedTypes) => void;
    onPlay?: (data: EventPlayTypes) => void;
    onPlaying?: () => void;
    onWaiting?: () => void;
    onPause?: (data: EventPauseTypes) => void;
    onEnded?: () => void;
    onTimeUpdate?: (data: EventTimeUpdateTypes) => void;
    onProgress?: (data: EventProgressTypes) => void;
    onDurationChange?: (data: EventDurationChangeTypes) => void;
    onVolumeChange?: (data: EventVolumeChangeTypes) => void;
    onPlaybackRateChange?: (data: EventPlaybackRateChangeTypes) => void;
    onPipChange?: (data: EventPipChangeTypes) => void;
    onSeeking?: (data: EventSeekingTypes) => void;
    onSeeked?: (data: EventSeekedTypes) => void;
    onFullscreenChange?: (data: EventFullscreenChangeTypes) => void;
    onCallAction?: (data: EventCallActionTypes) => void;
    onCallBookmark?: (data: EventCallBookmarkTypes) => void;
    /** @experimental */
    onAdBreakStateChanged?: (data: EventAdBreakStateChangedTypes) => void;
    /** @experimental */
    onControlBarVisibilityChanged?: (data: EventControlBarVisibilityChangedTypes) => void;
    /** @experimental With `actionOverrides.fullscreen: 'event'`. */
    onFullscreenActionPerformed?: () => void;
    /** @experimental With `actionOverrides.screenshot: 'event'`. */
    onScreenshotActionPerformed?: () => void;
    /** @experimental With `actionOverrides.transcription: 'event'`. */
    onTranscriptionActionPerformed?: () => void;
    /** @experimental With `actionOverrides.next: 'event'`. */
    onNextActionPerformed?: () => void;
    /** @experimental With `actionOverrides.previous: 'event'`. */
    onPreviousActionPerformed?: () => void;
    /** @experimental With `actionOverrides.chapterTitle: 'event'`. */
    onChapterTitleActionPerformed?: () => void;
    onError?: (data: EventErrorTypes) => void;
    /** Playback is impossible in this environment (no codec, CDM, …). `onError` is not called then. */
    onUnsupported?: (data: EventUnsupportedTypes) => void;
    onDestroy?: () => void;
};
declare class Player extends Component<PlayerPropsTypes> {
    private playerLoad;
    private readonly parentsRef;
    private player;
    /**
     * Creation generation. Every `create()` and unmount bumps it; a `create()` whose
     * generation is no longer current drops its result (destroying the created player)
     * and does not call `onInit`/`onInitError`.
     */
    private createSeq;
    /** Generation of the `create()` in progress, `null` if none. */
    private creatingSeq;
    static defaultProps: {
        width: string;
        height: string;
        autoPause: boolean;
        localStorage: boolean;
        playsInline: boolean;
    };
    componentDidUpdate(prevProps: Readonly<PlayerPropsTypes>): void;
    componentWillUnmount(): void;
    private handleJSLoad;
    /** Returns `true` if the player has to be re-created. */
    private shouldPlayerUpdate;
    private shouldPlaylistUpdate;
    private updateTitleOptions;
    private updatePosterOptions;
    private updateSubtitleOptions;
    private updateDrmAuthTokenOptions;
    private updateChaptersOptions;
    private updateVttOptions;
    private updateBookmarksOptions;
    private updateCtaOptions;
    private readyPlaylistOptions;
    private isCurrentCreate;
    /** Marks the `create()` in progress as stale: its result will be dropped. */
    private invalidateCreate;
    /**
     * (Re)creates the player. Never rejects: errors of the current generation go to `onInitError`,
     * results and errors of stale generations are dropped.
     * There is no way to abort `IframePlayer.create`, so a stale creation is not awaited:
     * the container is cleared right away and the stale player is destroyed when it arrives.
     */
    private create;
    private createInternal;
    private handleInitError;
    private destroyPlayer;
    private destroy;
    /**
     * Forwards player events to the `on*` props. An event the IFrame API does not have
     * (an older script from `playerScriptUrl`) is skipped.
     */
    private subscribe;
    private getQueryParams;
    private makeURL;
    private getIFrameUrl;
    private createPlayer;
    private setPlaylistItemOptions;
    isPaused: () => Promise<boolean>;
    isEnded: () => Promise<boolean>;
    /** `allowMuted` - if playback with sound is not allowed, try to start it muted. */
    play: (options?: PlayOptionsTypes) => Promise<void>;
    pause: () => Promise<void>;
    stop: () => Promise<void>;
    getCurrentTime: () => Promise<number>;
    getDuration: () => Promise<number>;
    seekTo: (time: number) => Promise<void>;
    isMuted: () => Promise<boolean>;
    mute: () => Promise<void>;
    unmute: () => Promise<void>;
    getVolume: () => Promise<number>;
    setVolume: (value: number) => Promise<void>;
    getPlaybackRate: () => Promise<number>;
    setPlaybackRate: (value: number) => Promise<void>;
    getVideoQualityList: () => Promise<readonly Api.VideoQuality[]>;
    getVideoQuality: () => Promise<Api.VideoQuality>;
    setVideoQuality: (quality: Api.VideoQuality) => Promise<void>;
    /** Enables subtitles in the given language or the default track. */
    enableTextTrack: (lang?: string) => Promise<void>;
    disableTextTrack: () => Promise<void>;
    closeCTA: () => Promise<void>;
    isFullscreen: () => Promise<boolean>;
    setFullscreen: (fullscreen: boolean) => Promise<void>;
    isPip: () => Promise<boolean>;
    setPip: (pip: boolean) => Promise<void>;
    /** The current playlist item or the one with the given path or ID. */
    getPlaylistItem: (pathOrId?: PlaylistPathTypes | string) => Promise<{
        readonly id: string | undefined;
    } | undefined>;
    getPlaylistSnapshot: () => Promise<readonly Api.PlaylistItemOptions[]>;
    /** Chapters of the current playlist item or the one with the given path or ID. */
    getChapters: (pathOrId?: PlaylistPathTypes | string) => Promise<readonly ChapterTypes[]>;
    switchTo: (pathOrId: PlaylistPathTypes | string, options?: SwitchToOptionsTypes) => Promise<void>;
    next: () => Promise<void>;
    previous: () => Promise<void>;
    /** @experimental Shows the AirPlay device picker. */
    airPlayPrompt: () => Promise<void>;
    /** @experimental Shows the Chromecast device picker. */
    castPrompt: () => Promise<void>;
    private handleJSLoadError;
    private handleEventReady;
    render(): React.JSX.Element;
}
export default Player;
