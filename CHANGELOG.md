# Changelog

## [0.7.0](https://github.com/kinescope/react-kinescope-player/compare/v0.6.0...v0.7.0) (2026-12-08)


### Features

* props, events and methods of player-iframe-api-loader 0.11 ([29fd5f8](https://github.com/kinescope/react-kinescope-player/commit/29fd5f8608bcad078460cce3bc503178b0b932bf))
* props, events and methods of player-iframe-api-loader 0.11 ([703616b](https://github.com/kinescope/react-kinescope-player/commit/703616b495157e8944b7aea87dfe2f22bcf66cbc))


### Miscellaneous Chores

* add release-please ([20f5503](https://github.com/kinescope/react-kinescope-player/commit/20f5503d9d5ee0742c57c03ba074829465e925c3))
* add release-please ([1408ac7](https://github.com/kinescope/react-kinescope-player/commit/1408ac752e78d1f9b12fd28842cbc43f72011673))

## [0.6.0](https://github.com/kinescope/react-kinescope-player/compare/v0.5.4...v0.6.0) (2026-11-20)

### Features

* player publish and types ([e30c76b](https://github.com/kinescope/react-kinescope-player/commit/e30c76b5aa5e485730b94f034845dd789756407f))

### Bug Fixes

* guard consumer callbacks, script load timeout, muted while creating ([71288b8](https://github.com/kinescope/react-kinescope-player/commit/71288b88ffcf8b87caa0ab7f695ba49960cf23e6))
* script load hangs and player re-creation races ([049cda5](https://github.com/kinescope/react-kinescope-player/commit/049cda585dd468755d89911c7acacf6b767d6225))

## [0.6.0-beta.0](https://github.com/kinescope/react-kinescope-player/compare/v0.5.4...v0.6.0-beta.0) (2026-11-19)

### Features

* player publish and types ([e30c76b](https://github.com/kinescope/react-kinescope-player/commit/e30c76b5aa5e485730b94f034845dd789756407f))

### Bug Fixes

* guard consumer callbacks, script load timeout, muted while creating ([71288b8](https://github.com/kinescope/react-kinescope-player/commit/71288b88ffcf8b87caa0ab7f695ba49960cf23e6))
* script load hangs and player re-creation races ([049cda5](https://github.com/kinescope/react-kinescope-player/commit/049cda585dd468755d89911c7acacf6b767d6225))

### Details

* **IFrame API script loading.** A failed script no longer hangs the other players on the page: every waiting player gets `onJSLoadError`, the failed `<script>` tag is removed and the next mounted player loads the script again. Each attempt fails on a network error or after 15 s without an answer; 3 attempts in total. Loading starts in `componentDidMount`, so the player is created in transitions, time-sliced renders and StrictMode.
* **Player re-creation.** Fast prop changes (`videoId`, `query`, size, …) and unmount during creation no longer produce `Container … not found` / `contentWindow is null` in `onInitError`, leaked players or `unhandledrejection`. A superseded creation calls neither `onInit` nor `onInitError`.
* **New props:** `createTimeout`, `attemptTimeout`, `errorScreen` (passed to `IframePlayer.create`), `playerScriptUrl`.
* **New exported type:** `JSLoadError`.
* **Package:** only `dist` is published; `@kinescope/player-iframe-api-loader` is a dependency now, so the published types no longer fail with `Cannot find namespace 'Kinescope'`.

### Behavior changes

* `onJSLoadError` receives the error (`Event | Error`) and comes after retries.
* `onInit` is called after the player has subscribed to its events.
* Without `onInitError`, a creation error is logged with `console.error` instead of an `unhandledrejection`.
* An exception thrown by `onInit`, `onInitError`, `onJSLoad` or `onJSLoadError` is reported via `reportError` (the `error` event on `window`) instead of an `unhandledrejection`.
* A `muted` change made while the player is being created is applied to the created player.

### [0.5.4](https://github.com/kinescope/react-kinescope-player/compare/v0.5.3...v0.5.4) (2025-04-04)


### Features

* Query ([2e3b4ed](https://github.com/kinescope/react-kinescope-player/commit/2e3b4eda3173658c7be82c178dcda7250445ffe9))

### [0.5.3](https://github.com/kinescope/react-kinescope-player/compare/v0.5.2...v0.5.3) (2025-02-13)

### Features

* react 19 ([d4cacd4](https://github.com/kinescope/react-kinescope-player/commit/d4cacd42f5fed356562b4cc4ba7bc7a881fb367a))

### Update

* player-iframe-api-loader@0.0.19 ([dfa5e20](https://github.com/kinescope/react-kinescope-player/commit/dfa5e204e0e70e6d609a0ff43111d3ce13e97a68))

### [0.5.2](https://github.com/kinescope/react-kinescope-player/compare/v0.4.7...v0.5.2) (2024-10-16)

### [0.4.7](https://github.com/kinescope/react-kinescope-player/compare/v0.4.6...v0.4.7) (2024-09-27)

### Features

* onInit, onInitError ([7d19dbe](https://github.com/kinescope/react-kinescope-player/commit/7d19dbe517d44e280c51f721f898e22d7fdbdb11))

### [0.4.6](https://github.com/kinescope/react-kinescope-player/compare/v0.4.5...v0.4.6) (2024-07-24)

### Features

* theme subtitles ([838aeca](https://github.com/kinescope/react-kinescope-player/commit/838aeca0aa323e8877cc092b36496a4b9c97be38))

### [0.4.5](https://github.com/kinescope/react-kinescope-player/compare/v0.4.4...v0.4.5) (2024-01-24)

### Features

* isPip setPip ([c5c8373](https://github.com/kinescope/react-kinescope-player/commit/c5c8373eaeee7a25738841f752125dc5184557d0))

### [0.4.4](https://github.com/kinescope/react-kinescope-player/compare/v0.4.3...v0.4.4) (2023-10-31)

### Features

* PipChange ([aa6b09b](https://github.com/kinescope/react-kinescope-player/commit/aa6b09b53061f6cf81c14c92c260c6f2a2a4e45f))

### [0.4.3](https://github.com/kinescope/react-kinescope-player/compare/v0.4.2...v0.4.3) (2023-10-04)

### Features

* example next js tsx ([2aa05ff](https://github.com/kinescope/react-kinescope-player/commit/2aa05fff5a58bbf65001dbe9f3aa864257c5fdac))
* preload ([f36d604](https://github.com/kinescope/react-kinescope-player/commit/f36d604585330d3ba20d7b37307583fd109dc242))

### [0.4.2](https://github.com/kinescope/react-kinescope-player/compare/v0.4.1...v0.4.2) (2023-09-21)

### Bug Fixes

* package.json export types ([ed0e780](https://github.com/kinescope/react-kinescope-player/commit/ed0e78022e0ca959db15ca48bdbfc2d7d4d1763f))

### [0.4.1](https://github.com/kinescope/react-kinescope-player/compare/v0.4.0...v0.4.1) (2023-08-30)

### Bug Fixes

* previous ([899ea4b](https://github.com/kinescope/react-kinescope-player/commit/899ea4b975c1fdcde3042f5c7f268dfb98227777))

## [0.4.0](https://github.com/kinescope/react-kinescope-player/compare/v0.3.4...v0.4.0) (2023-08-09)

### Features
* playlist,
* add event onCurrentTrackChanged,
* remove event onAutoQualityChanged,
* rename event onSeeked,
* add methods: getPlaylistItem, switchTo, next, previous

### [0.3.4](https://github.com/kinescope/react-kinescope-player/compare/v0.3.3...v0.3.4) (2023-04-21)

### Features

* localStorage ([69b1173](https://github.com/kinescope/react-kinescope-player/commit/69b117319df53b0add960007d63fd302574c5c2c))
* doc localStorage ([d6484e1](https://github.com/kinescope/react-kinescope-player/commit/d6484e151c76dc11894cd6cb37ec8fe14e10f14c))

### [0.3.3](https://github.com/kinescope/react-kinescope-player/compare/v0.3.2...v0.3.3) (2023-03-23)

### Bug Fixes

* type ([8148bf0](https://github.com/kinescope/react-kinescope-player/commit/8148bf0a0d1944d375ab7fe33caf85bba6205e74))

### [0.3.2](https://github.com/kinescope/react-kinescope-player/compare/v0.3.1...v0.3.2) (2023-03-23)

### Bug Fixes

* not init options ([a26baad](https://github.com/kinescope/react-kinescope-player/commit/a26baadf38815c2b21ce5aee388394ca5cc3c532))

### [0.3.1](https://github.com/kinescope/react-kinescope-player/compare/v0.3.0...v0.3.1) (2023-03-20)

### Features

* add query ([8d70cb1](https://github.com/kinescope/react-kinescope-player/commit/8d70cb18fc10740a0bf3561c6deaa31914e1802d))

## [0.3.0](https://github.com/kinescope/react-kinescope-player/compare/v0.2.19...v0.3.0) (2022-09-12)

### Features

* update props watermark ([9aa2740](https://github.com/kinescope/react-kinescope-player/commit/9aa2740dac4fc1122ff8eda6539a4153cf75b2ba))

### [0.2.19](https://github.com/kinescope/react-kinescope-player/compare/v0.2.18...v0.2.19) (2022-08-22)

### Features

* New props: drmAuthToken ([171d0f2](https://github.com/kinescope/react-kinescope-player/commit/171d0f2c51e8ac7f99eb697f10908ade093a64a0))

### [0.2.18](https://github.com/kinescope/react-kinescope-player/compare/v0.2.17...v0.2.18) (2022-04-25)

### Features
* Add react 18 ([3ff3841](https://github.com/kinescope/react-kinescope-player/commit/3ff3841fb7c23bea26869fdef742b3cf1323e6f8))

### [0.2.17](https://github.com/kinescope/react-kinescope-player/compare/v0.2.16...v0.2.17) (2022-03-04)

### Features

* New props: controls, mainPlayButton, playbackRateButton ([351f4c2](https://github.com/kinescope/react-kinescope-player/commit/351f4c2ad1d997152b169966ec0a448661d9e510))

### [0.2.16](https://github.com/kinescope/react-kinescope-player/compare/v0.2.15...v0.2.16) (2022-02-18)

### Bug Fixes

* fast re create player fix ([99f023f](https://github.com/kinescope/react-kinescope-player/commit/99f023f49865ad2dc046e8b33feb5863677487ad))
* packages ([6ebc172](https://github.com/kinescope/react-kinescope-player/commit/6ebc172d76c19be439287e4fdffaafe1fac7a314))

### [0.2.15](https://github.com/kinescope/react-kinescope-player/compare/v0.2.14...v0.2.15) (2021-07-17)

### Bug Fixes

* destroy ([81ee698](https://github.com/kinescope/react-kinescope-player/commit/81ee6986ad5c568ce631bfb7bb470946bad62570))

### [0.2.14](https://github.com/kinescope/react-kinescope-player/compare/v0.2.13...v0.2.14) (2021-06-21)

### Features

* spike player api >= 2.17 ([8e2740c](https://github.com/kinescope/react-kinescope-player/commit/8e2740c13f276fe61897ee9d9410ad5bba888dd6)) ([38386b1](https://github.com/kinescope/react-kinescope-player/commit/38386b104cabdd2b464be7cb1475312cef13db4a))

### [0.2.13](https://github.com/kinescope/react-kinescope-player/compare/v0.2.12...v0.2.13) (2021-06-08)

### [0.2.12](https://github.com/kinescope/react-kinescope-player/compare/v0.2.11...v0.2.12) (2021-06-08)

### Bug Fixes

* fast change videoId ([ee17e26](https://github.com/kinescope/react-kinescope-player/commit/ee17e2672a1f27bb5b6791ccf99c7e31b935e89d))

### [0.2.11](https://github.com/kinescope/react-kinescope-player/compare/v0.2.10...v0.2.11) (2021-06-08)

### Features

* New method: closeCTA ([c933bb0](https://github.com/kinescope/react-kinescope-player/commit/c933bb074fcec6da56738a302c0b1ee0874718d2))

### [0.2.10](https://github.com/kinescope/react-kinescope-player/compare/v0.2.9...v0.2.10) (2021-04-22)

### Features

* New props: watermarkText and watermarkMode ([46166e4](https://github.com/kinescope/react-kinescope-player/commit/46166e4a618749fa0e8d48dcdaf8184daddbcf5e))

### [0.2.9](https://github.com/kinescope/react-kinescope-player/compare/v0.2.8...v0.2.9) (2021-04-12)

### Bug Fixes

* remove throw THROW_PLAYER_NOT_READY ([6012538](https://github.com/kinescope/react-kinescope-player/commit/601253885a65bc28a38197876f90af837a9cb62b))

### [0.2.8](https://github.com/kinescope/react-kinescope-player/compare/v0.2.7...v0.2.8) (2021-04-01)

### Bug Fixes

* two player loading ([af24be4](https://github.com/kinescope/react-kinescope-player/commit/af24be427321556be37671336057ed3b8a0e1763))


### [0.2.7](https://github.com/kinescope/react-kinescope-player/compare/v0.2.6...v0.2.7) (2021-03-19)

### Bug Fixes

* bookmark add title ([2813668](https://github.com/kinescope/react-kinescope-player/commit/28136683b261b1edf9dab544cb379efd1eda157c))


### [0.2.6](https://github.com/kinescope/react-kinescope-player/compare/v0.2.5...v0.2.6) (2021-03-19)

### Features

* New props: actions, bookmarks ([7052064](https://github.com/kinescope/react-kinescope-player/commit/7052064a163fbca217f02c6cfa6bfc454c6b0a10))
* New events: onSeekChapter, onCallAction, onCallBookmark ([7052064](https://github.com/kinescope/react-kinescope-player/commit/7052064a163fbca217f02c6cfa6bfc454c6b0a10))
