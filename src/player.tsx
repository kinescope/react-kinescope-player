/*
 * Global `Kinescope` types. A reference (not an import) keeps them in the emitted d.ts
 * without adding a runtime import to the bundle.
 */
/// <reference types="@kinescope/player-iframe-api-loader" preserve="true" />
import React, {Component, createRef} from 'react';
import isEqual from 'react-fast-compare';
import Loader, {JSLoadError} from './loader';
import {callSafely} from './tools/callback';
import {VIDEO_HOST, VIDEO_PLAYLIST_HOST} from './constant';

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

export type {JSLoadError};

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

	/* Video (playlist item) */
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

	/* Behavior */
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

	/* UI */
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

	/* Settings */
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

type EventPropTypes = {
	[K in keyof PlayerPropsTypes]-?: K extends `on${string}` ? K : never;
}[keyof PlayerPropsTypes];

/** Player events and the props they are forwarded to. `Ready` is handled separately. */
const EVENT_PROPS: ReadonlyArray<[Exclude<keyof Api.Player.Events, 'Ready'>, EventPropTypes]> = [
	['LoadStart', 'onLoadStart'],
	['Loaded', 'onLoaded'],
	['QualityChanged', 'onQualityChanged'],
	['CurrentTrackChanged', 'onCurrentTrackChanged'],
	['SeekChapter', 'onSeekChapter'],
	['SizeChanged', 'onSizeChanged'],
	['Play', 'onPlay'],
	['Playing', 'onPlaying'],
	['Waiting', 'onWaiting'],
	['Pause', 'onPause'],
	['Ended', 'onEnded'],
	['TimeUpdate', 'onTimeUpdate'],
	['Progress', 'onProgress'],
	['DurationChange', 'onDurationChange'],
	['VolumeChange', 'onVolumeChange'],
	['PlaybackRateChange', 'onPlaybackRateChange'],
	['PipChange', 'onPipChange'],
	['Seeking', 'onSeeking'],
	['Seeked', 'onSeeked'],
	['FullscreenChange', 'onFullscreenChange'],
	['CallAction', 'onCallAction'],
	['CallBookmark', 'onCallBookmark'],
	['AdBreakStateChanged', 'onAdBreakStateChanged'],
	['ControlBarVisibilityChanged', 'onControlBarVisibilityChanged'],
	['FullscreenActionPerformed', 'onFullscreenActionPerformed'],
	['ScreenshotActionPerformed', 'onScreenshotActionPerformed'],
	['TranscriptionActionPerformed', 'onTranscriptionActionPerformed'],
	['NextActionPerformed', 'onNextActionPerformed'],
	['PreviousActionPerformed', 'onPreviousActionPerformed'],
	['ChapterTitleActionPerformed', 'onChapterTitleActionPerformed'],
	['Error', 'onError'],
	['Unsupported', 'onUnsupported'],
	['Destroy', 'onDestroy'],
];

/**
 * Props passed to the player only on creation: a change re-creates the player.
 * Not here: `muted` (applied with mute/unmute) and the video props applied with
 * `setPlaylistItemOptions` (`title`, `subtitle`, `poster`, `chapters`, `vtt`, `bookmarks`,
 * `callToAction`, `drmAuthToken`).
 */
const CREATE_PROPS = [
	'videoId',
	'query',
	'createTimeout',
	'attemptTimeout',
	'errorScreen',
	'startTime',
	'quality',
	'qualityLabels',
	'audioTrack',
	'audioTrackLabels',
	'files',
	'ad',
	'intro',
	'width',
	'height',
	'autoPlay',
	'autoPause',
	'loop',
	'playsInline',
	'preload',
	'volume',
	'playbackRate',
	'textTrack',
	'keyboard',
	'fullscreenFallback',
	'playback',
	'maxAbrQuality',
	'screenWakeLock',
	'localStorage',
	'playlistOptions',
	'language',
	'controls',
	'mainPlayButton',
	'showTitle',
	'showTime',
	'transparent',
	'branding',
	'playbackRates',
	'buttonsBar',
	'progressBar',
	'chapterTitle',
	'playButton',
	'volumeButton',
	'settingsButton',
	'subtitlesButton',
	'audioTracksButton',
	'chaptersButton',
	'attachmentsButton',
	'playlistButton',
	'autoSwitchButton',
	'previousButton',
	'nextButton',
	'liveButton',
	'pipButton',
	'airplayButton',
	'chromecastButton',
	'chatButton',
	'playbackRateButton',
	'fullscreenButton',
	'playSoundButton',
	'screenshotButton',
	'transcriptionButton',
	'watermark',
	'theme',
	'externalId',
	'googleAnalytics',
	'yandexMetrics',
	'actionOverrides',
] as const satisfies ReadonlyArray<keyof PlayerPropsTypes>;

let index = 1;

function getNextIndex() {
	return index++;
}

function getNextPlayerId() {
	return `__kinescope_player_${getNextIndex()}`;
}

class Player extends Component<PlayerPropsTypes> {
	private playerLoad: boolean = false;
	private readonly parentsRef = createRef<HTMLDivElement>();
	private player: Api.Player | null = null;
	/**
	 * Creation generation. Every `create()` and unmount bumps it; a `create()` whose
	 * generation is no longer current drops its result (destroying the created player)
	 * and does not call `onInit`/`onInitError`.
	 */
	private createSeq: number = 0;
	/** Generation of the `create()` in progress, `null` if none. */
	private creatingSeq: number | null = null;

	static defaultProps = {
		width: '100%',
		height: '100%',
		autoPause: true,
		localStorage: true,
		playsInline: true,
	};

	componentDidUpdate(prevProps: Readonly<PlayerPropsTypes>) {
		if (this.shouldPlayerUpdate(prevProps)) {
			/*
			 * The new player is created with the current props, playlist options included.
			 * Until the script is loaded there is nothing to re-create: handleJSLoad creates the player.
			 */
			this.playerLoad && this.create();
			return;
		}
		this.shouldPlaylistUpdate(prevProps).catch(() => {});
	}

	/*
	 * Callbacks after unmount: Loader drops script load results after its own unmount,
	 * invalidateCreate() drops the creation in progress.
	 */
	componentWillUnmount() {
		this.invalidateCreate();
		this.destroy();
	}

	private handleJSLoad = () => {
		if (!this.playerLoad) {
			this.playerLoad = true;
			const {onJSLoad} = this.props;
			callSafely(onJSLoad);
		}
		if (this.player || this.creatingSeq !== null) {
			return;
		}
		this.create();
	};

	/** Returns `true` if the player has to be re-created. */
	private shouldPlayerUpdate = (prevProps: Readonly<PlayerPropsTypes>): boolean => {
		const {muted} = this.props;
		if (muted !== prevProps.muted && this.player) {
			(muted ? this.mute() : this.unmute()).catch(() => {});
		}

		return CREATE_PROPS.some(key => !isEqual(this.props[key], prevProps[key]));
	};

	private shouldPlaylistUpdate = async (prevProps: PlayerPropsTypes) => {
		const {title, subtitle, poster, chapters, vtt, bookmarks, callToAction, drmAuthToken} =
			this.props;

		if (title !== prevProps.title) {
			await this.updateTitleOptions();
		}

		if (!isEqual(poster, prevProps.poster)) {
			await this.updatePosterOptions();
		}

		if (subtitle !== prevProps.subtitle) {
			await this.updateSubtitleOptions();
		}

		if (drmAuthToken !== prevProps.drmAuthToken) {
			await this.updateDrmAuthTokenOptions();
		}

		if (!isEqual(chapters, prevProps.chapters)) {
			await this.updateChaptersOptions();
		}

		if (!isEqual(vtt, prevProps.vtt)) {
			await this.updateVttOptions();
		}

		if (!isEqual(bookmarks, prevProps.bookmarks)) {
			await this.updateBookmarksOptions();
		}

		if (!isEqual(callToAction, prevProps.callToAction)) {
			await this.updateCtaOptions();
		}
	};

	private updateTitleOptions = async () => {
		const {title} = this.props;
		await this.setPlaylistItemOptions({
			title: title,
		});
	};

	private updatePosterOptions = async () => {
		const {poster} = this.props;
		await this.setPlaylistItemOptions({
			poster: poster,
		});
	};

	private updateSubtitleOptions = async () => {
		const {subtitle} = this.props;
		await this.setPlaylistItemOptions({
			subtitle: subtitle,
		});
	};

	private updateDrmAuthTokenOptions = async () => {
		const {drmAuthToken} = this.props;
		await this.setPlaylistItemOptions({
			drm: {
				auth: {
					token: drmAuthToken,
				},
			},
		});
	};

	private updateChaptersOptions = async () => {
		const {chapters} = this.props;
		await this.setPlaylistItemOptions({
			chapters: chapters,
		});
	};

	private updateVttOptions = async () => {
		const {vtt} = this.props;
		await this.setPlaylistItemOptions({
			vtt: vtt,
		});
	};

	private updateBookmarksOptions = async () => {
		const {bookmarks} = this.props;
		await this.setPlaylistItemOptions({
			bookmarks: bookmarks,
		});
	};

	private updateCtaOptions = async () => {
		const {callToAction} = this.props;
		await this.setPlaylistItemOptions({
			cta: callToAction,
		});
	};

	private readyPlaylistOptions = async () => {
		const {title, subtitle, poster, chapters, vtt, bookmarks, callToAction, drmAuthToken} =
			this.props;
		let options: Api.PlaylistItemOptions = {};

		if (title !== undefined) {
			options.title = title;
		}
		if (subtitle !== undefined) {
			options.subtitle = subtitle;
		}
		if (poster !== undefined) {
			options.poster = poster;
		}
		if (chapters !== undefined) {
			options.chapters = chapters;
		}
		if (vtt !== undefined) {
			options.vtt = vtt;
		}
		if (bookmarks !== undefined) {
			options.bookmarks = bookmarks;
		}
		if (callToAction !== undefined) {
			options.cta = callToAction;
		}
		if (drmAuthToken !== undefined) {
			options.drm = {
				auth: {
					token: drmAuthToken,
				},
			};
		}

		await this.setPlaylistItemOptions(options);
	};

	private isCurrentCreate = (seq: number) => seq === this.createSeq;

	/** Marks the `create()` in progress as stale: its result will be dropped. */
	private invalidateCreate = () => {
		this.createSeq++;
		this.creatingSeq = null;
	};

	/**
	 * (Re)creates the player. Never rejects: errors of the current generation go to `onInitError`,
	 * results and errors of stale generations are dropped.
	 * There is no way to abort `IframePlayer.create`, so a stale creation is not awaited:
	 * the container is cleared right away and the stale player is destroyed when it arrives.
	 */
	private create = async (): Promise<void> => {
		this.invalidateCreate();
		const seq = this.createSeq;
		this.creatingSeq = seq;
		try {
			await this.createInternal(seq);
		} catch (e) {
			/* unexpected error: user callbacks are already guarded by callSafely */
			if (this.isCurrentCreate(seq)) {
				this.handleInitError(e as Error);
			}
		} finally {
			if (this.creatingSeq === seq) {
				this.creatingSeq = null;
			}
		}
	};

	private createInternal = async (seq: number) => {
		await this.destroy();

		const parentsRef = this.parentsRef.current;
		if (!this.isCurrentCreate(seq) || !this.playerLoad || !parentsRef) {
			return;
		}

		/* create playerId */
		parentsRef.textContent = '';
		const playerId = getNextPlayerId();
		const playerDiv = document.createElement('div');
		playerDiv.setAttribute('id', playerId);
		parentsRef.appendChild(playerDiv);

		/* fast re-create player fix */
		await new Promise(resolve => {
			setTimeout(resolve, 0);
		});
		if (!this.isCurrentCreate(seq) || !document.getElementById(playerId)) {
			return;
		}

		/* muted may change while creating; it is applied to the created player below */
		const mutedOnCreate = this.props.muted;
		let player: Api.Player;
		try {
			player = await this.createPlayer(playerId);
		} catch (e) {
			if (this.isCurrentCreate(seq)) {
				this.handleInitError(e as Error);
			}
			return;
		}

		if (!this.isCurrentCreate(seq)) {
			/* superseded or unmounted while creating */
			this.destroyPlayer(player);
			return;
		}

		this.player = player;
		this.subscribe(player);
		const {muted, onInit} = this.props;
		if (muted !== undefined && muted !== mutedOnCreate) {
			(muted ? player.mute() : player.unmute()).catch(() => {});
		}
		callSafely(onInit, {playerId: playerId});
	};

	private handleInitError = (error: Error) => {
		const {onInitError} = this.props;
		if (onInitError) {
			callSafely(onInitError, error);
			return;
		}
		console.error(error);
	};

	private destroyPlayer = async (player: Api.Player) => {
		try {
			await player.destroy();
		} catch {
			/* the iframe may be already removed */
		}
	};

	private destroy = async () => {
		const player = this.player;
		if (!player) {
			return;
		}
		this.player = null;
		await this.destroyPlayer(player);
	};

	/**
	 * Forwards player events to the `on*` props. An event the IFrame API does not have
	 * (an older script from `playerScriptUrl`) is skipped.
	 */
	private subscribe = (player: Api.Player) => {
		const {Events} = player;
		const ready = Events.Ready as Api.Player.EventType | undefined;
		if (ready !== undefined) {
			player.on(ready, this.handleEventReady as Api.Player.EventHandler);
		}
		EVENT_PROPS.forEach(([event, prop]) => {
			const type = Events[event] as Api.Player.EventType | undefined;
			if (type === undefined) {
				return;
			}
			const handler: Api.Player.EventHandler = ({data}) => {
				const callback = this.props[prop] as ((data: unknown) => void) | undefined;
				callback && callback(data);
			};
			player.on(type, handler);
		});
	};

	private getQueryParams = () => {
		const {query} = this.props;
		const params: [string, string][] = [];
		query?.duration && params.push(['duration', query.duration.toString()]);
		query?.seek && params.push(['seek', query.seek.toString()]);
		query?.playerId && params.push(['player_id', query.playerId]);
		return params;
	};

	private makeURL = (url: string) => {
		const _url = new URL(url);
		this.getQueryParams().forEach(function (params) {
			_url.searchParams.append(params[0], params[1]);
		});
		return _url.toString();
	};

	private getIFrameUrl = () => {
		const {videoId} = this.props;
		if (Array.isArray(videoId)) {
			return this.makeURL(VIDEO_PLAYLIST_HOST + videoId.join(','));
		}
		return this.makeURL(VIDEO_HOST + videoId);
	};

	private createPlayer = async (playerId: string) => {
		const p = this.props;

		const options: Api.CreateOptions = {
			url: this.getIFrameUrl(),
			size: {width: p.width, height: p.height},
			behavior: {
				autoPause: p.autoPause,
				autoPlay: p.autoPlay,
				loop: p.loop,
				muted: p.muted,
				volume: p.volume,
				playbackRate: p.playbackRate,
				playsInline: p.playsInline,
				preload: p.preload,
				localStorage: p.localStorage,
				textTrack: p.textTrack,
				keyboard: p.keyboard,
				fullscreenFallback: p.fullscreenFallback,
				playback: p.playback,
				maxAbrQuality: p.maxAbrQuality,
				screenWakeLock: p.screenWakeLock,
				playlist: p.playlistOptions,
			},
			playlist: [
				{
					title: p.title,
					subtitle: p.subtitle,
					poster: p.poster,
					time: p.startTime,
					quality: p.quality,
					qualityLabels: p.qualityLabels,
					audioTrack: p.audioTrack,
					audioTrackLabels: p.audioTrackLabels,
					chapters: p.chapters,
					vtt: p.vtt,
					files: p.files,
					bookmarks: p.bookmarks,
					cta: p.callToAction,
					ad: p.ad,
					intro: p.intro,
					drm: {
						auth: {
							token: p.drmAuthToken,
						},
					},
				},
			],
			ui: {
				language: p.language,
				controls: p.controls,
				mainPlayButton: p.mainPlayButton,
				title: p.showTitle,
				time: p.showTime,
				transparent: p.transparent,
				branding: p.branding,
				playbackRates: p.playbackRates,
				buttonsBar: p.buttonsBar,
				progressBar: p.progressBar,
				chapterTitle: p.chapterTitle,
				playButton: p.playButton,
				volumeButton: p.volumeButton,
				settingsButton: p.settingsButton,
				subtitlesButton: p.subtitlesButton,
				audioTracksButton: p.audioTracksButton,
				chaptersButton: p.chaptersButton,
				attachmentsButton: p.attachmentsButton,
				playlistButton: p.playlistButton,
				autoSwitchButton: p.autoSwitchButton,
				previousButton: p.previousButton,
				nextButton: p.nextButton,
				liveButton: p.liveButton,
				pipButton: p.pipButton,
				airplayButton: p.airplayButton,
				chromecastButton: p.chromecastButton,
				chatButton: p.chatButton,
				playbackRateButton: p.playbackRateButton,
				fullscreenButton: p.fullscreenButton,
				playSoundButton: p.playSoundButton,
				screenshotButton: p.screenshotButton,
				transcriptionButton: p.transcriptionButton,
				watermark: p.watermark,
			},
			theme: p.theme,
			settings: {
				externalId: p.externalId,
				googleAnalytics: p.googleAnalytics,
				yandexMetrics: p.yandexMetrics,
				actionOverrides: p.actionOverrides,
			},
		};
		const {createTimeout, attemptTimeout, errorScreen} = p;
		if (createTimeout !== undefined) {
			options.timeout = createTimeout;
		}
		if (attemptTimeout !== undefined) {
			options.attemptTimeout = attemptTimeout;
		}
		if (errorScreen !== undefined) {
			options.errorScreen = errorScreen;
		}

		if (!window.Kinescope?.IframePlayer)
			throw new Error('Kinescope PLayer: IframeApi is not loaded.');

		return window.Kinescope.IframePlayer.create(playerId, options);
	};

	private setPlaylistItemOptions = async (options: Api.PlaylistItemOptions): Promise<void> => {
		if (!this.player) {
			return Promise.resolve();
		}
		await this.player.setPlaylistItemOptions(options);
	};

	public isPaused = (): Promise<boolean> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.isPaused();
	};

	public isEnded = (): Promise<boolean> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.isEnded();
	};

	/** `allowMuted` - if playback with sound is not allowed, try to start it muted. */
	public play = (options?: PlayOptionsTypes): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.play(options);
	};

	public pause = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.pause();
	};

	public stop = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.stop();
	};

	public getCurrentTime = (): Promise<number> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getCurrentTime();
	};

	public getDuration = (): Promise<number> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getDuration();
	};

	public seekTo = (time: number): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.seekTo(time);
	};

	public isMuted = (): Promise<boolean> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.isMuted();
	};

	public mute = () => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.mute();
	};

	public unmute = () => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.unmute();
	};

	public getVolume = (): Promise<number> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getVolume();
	};

	public setVolume = (value: number): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.setVolume(value);
	};

	public getPlaybackRate = (): Promise<number> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getPlaybackRate();
	};

	public setPlaybackRate = (value: number): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.setPlaybackRate(value);
	};

	public getVideoQualityList = (): Promise<readonly Api.VideoQuality[]> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getVideoQualityList();
	};

	public getVideoQuality = (): Promise<Api.VideoQuality> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getVideoQuality();
	};

	public setVideoQuality = (quality: Api.VideoQuality): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.setVideoQuality(quality);
	};

	/** Enables subtitles in the given language or the default track. */
	public enableTextTrack = (lang?: string): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.enableTextTrack(lang);
	};

	public disableTextTrack = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.disableTextTrack();
	};

	public closeCTA = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.closeCTA();
	};

	public isFullscreen = (): Promise<boolean> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.isFullscreen();
	};

	public setFullscreen = (fullscreen: boolean): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.setFullscreen(fullscreen);
	};

	public isPip = (): Promise<boolean> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.isPip();
	};

	public setPip = (pip: boolean): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.setPip(pip);
	};

	/** The current playlist item or the one with the given path or ID. */
	public getPlaylistItem = (
		pathOrId?: PlaylistPathTypes | string,
	): Promise<{readonly id: string | undefined} | undefined> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getPlaylistItem(pathOrId);
	};

	public getPlaylistSnapshot = (): Promise<readonly Api.PlaylistItemOptions[]> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getPlaylistSnapshot();
	};

	/** Chapters of the current playlist item or the one with the given path or ID. */
	public getChapters = (
		pathOrId?: PlaylistPathTypes | string,
	): Promise<readonly ChapterTypes[]> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.getChapters(pathOrId);
	};

	public switchTo = (
		pathOrId: PlaylistPathTypes | string,
		options?: SwitchToOptionsTypes,
	): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.switchTo(pathOrId, options);
	};

	public next = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.next();
	};

	public previous = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.previous();
	};

	/** @experimental Shows the AirPlay device picker. */
	public airPlayPrompt = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.airPlayPrompt();
	};

	/** @experimental Shows the Chromecast device picker. */
	public castPrompt = (): Promise<void> => {
		if (!this.player) {
			return Promise.reject(null);
		}
		return this.player.castPrompt();
	};

	private handleJSLoadError = (error: JSLoadError) => {
		const {onJSLoadError} = this.props;
		callSafely(onJSLoadError, error);
	};

	private handleEventReady: Api.Player.EventHandler<Api.Player.Events['Ready']> = ({data}) => {
		const {onReady} = this.props;
		this.readyPlaylistOptions().catch(() => {});
		onReady && onReady(data);
	};

	render() {
		const {className, style, playerScriptUrl} = this.props;

		return (
			<Loader
				src={playerScriptUrl}
				onJSLoad={this.handleJSLoad}
				onJSLoadError={this.handleJSLoadError}
			>
				<span ref={this.parentsRef} className={className} style={style} />
			</Loader>
		);
	}
}

export default Player;
