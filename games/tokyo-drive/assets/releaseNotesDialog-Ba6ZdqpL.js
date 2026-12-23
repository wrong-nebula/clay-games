import{r as e,s as t,u as n}from"./i18n-Dg_QTVLE.js";import{t as r}from"./release-CcItnZR1.js";var i=/^\d+\.\d+\.\d+$/,a=/^\d{4}-\d{2}-\d{2}$/,o=/\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;function s(e){let t=[],n=e=>{e&&t.push({text:e})},r=0;for(let i of e.matchAll(o))n(e.slice(r,i.index)),i[1]===void 0?i[2]===void 0?i[4].startsWith(`https://`)?t.push({text:i[3],href:i[4]}):n(i[3]):t.push({text:i[2],code:!0}):t.push({text:i[1],strong:!0}),r=i.index+i[0].length;return n(e.slice(r)),t}function c(e){let t=e.replace(/\r\n?/g,`
`).split(`
`);if(t[0]?.trim()!==`---`)throw Error(`release note without front matter`);let n=t.indexOf(`---`,1);if(n<0)throw Error(`release note front matter is not closed`);let r=``;for(let e of t.slice(1,n)){let t=/^date:\s*(\S+)\s*$/.exec(e);t&&(r=t[1])}if(!a.test(r))throw Error(`release note date "${r}" is not YYYY-MM-DD`);return{date:r,body:t.slice(n+1).join(`
`)}}function l(e,t){if(!i.test(e))throw Error(`release note version "${e}" is not X.Y.Z`);let{date:n,body:r}=c(t),a=[],o={paragraph:[],list:null},l=()=>{o.paragraph.length&&a.push({kind:`paragraph`,text:s(o.paragraph.join(` `))}),o.list&&a.push({kind:`list`,items:o.list}),o.paragraph=[],o.list=null};for(let e of r.split(`
`)){let t=e.trim(),n=/^#{1,6}\s+(.*)$/.exec(t),r=/^[-*]\s+(.*)$/.exec(t);t?n?(l(),a.push({kind:`heading`,text:s(n[1])})):r?(o.paragraph.length&&l(),(o.list??=[]).push(s(r[1]))):o.list&&e.startsWith(` `)?o.list[o.list.length-1].push({text:` `},...s(t)):(o.list&&l(),o.paragraph.push(t)):l()}return l(),{version:e,date:n,blocks:a}}function u(e,t){let n=e.split(`.`).map(Number),r=t.split(`.`).map(Number);for(let e=0;e<3;e++)if(n[e]!==r[e])return r[e]-n[e];return 0}function d(e){let t=/(?:^|\/)(\d+\.\d+\.\d+)\.(ja|en)\.md$/.exec(e);return t?{version:t[1],locale:t[2]}:null}function f(e,t){let n=new Map;for(let[t,r]of Object.entries(e)){let e=d(t);if(!e)continue;let i=n.get(e.version)??{};i[e.locale]=r,n.set(e.version,i)}let r=t===`ja`?`en`:`ja`,i=[],a=[];for(let[e,o]of n){let n=o[t]??o[r];n!==void 0&&(o[t]===void 0&&a.push(e),i.push(l(e,n)))}return i.sort((e,t)=>u(e.version,t.version)),{notes:i,fallback:a.sort(u)}}var p=Object.assign({"../release-notes/1.2.0.en.md":`---
date: 2026-12-19
---

Updates since the hackathon submission (v1.0.0, 2026-10-05): about 320 pull requests. Rendering moved from three.js to native WebGPU, and a macOS app joined the browser game.

- **macOS app** (C++20 / Metal) that drives the same Tokyo, with \`tokyo-open-drive://\` links
- **Urban expressway on by default**, built to the Road Structure Ordinance, with entrances, ETC gates and a warp onto the decks
- **Pick your start on a map**, and a **wide map** while driving (Shift+O)
- **Toei buses** on their GTFS timetables, **bicycles** on roads and pavements
- Sidewalks and kerbs by rule (kerb cut-downs, tactile paving), lane counts from PLATEAU road widths, 83,000 street trees, utility poles, shop signs, rooftop plant, roadside life, fictional convenience stores and petrol stations
- One engine for street rules plus six newly checked signs; traffic volume by hour; smarter yielding and autopilot
- Look-ahead streaming and worker-built paving for smoother frames; a data-size notice before loading
`,"../release-notes/1.2.0.ja.md":`---
date: 2026-12-19
---

ハッカソン提出版（v1.0.0、2026-10-05）からの更新です。約 320 件の PR をまとめた版で、描画を three.js からネイティブ WebGPU に移し、macOS アプリを加えました。

### 新しく遊べるもの

- **macOS アプリ**（C++20・Metal）: 東京の街を走れるネイティブ版。路面と車種に合わせた走行、交通 AI、PLATEAU の無い街路の歩道、\`tokyo-open-drive://\` のリンクで開く
- **都市高速を既定でオン**: 床版・トンネル・掘割・分合流を道路構造令の線形で作り、入口（ETC ゲート・カラー舗装・注意看板）から乗れる。移動で床版へ直接ワープ
- **スタート地点を地図で選ぶ**（遊べる範囲と検索つき）、走行中の **広域地図**（Shift+O、目的地・移動も選べる）
- **都営バス**が GTFS の時刻表どおりに走り、停留所で乗降。**自転車**が車道と歩道を走る
- **ゴッドモード**（違反しても捕まらない）、スクショボタン、位置の共有（緯度経度は既定で非表示）

### 街並み

- 歩道と縁石を道路構造令のルールで描く（横断歩道の切り下げ、点字ブロック、歩車道境界ブロック、柵・コーン）
- 道路の凸凹をならし、PLATEAU の車道幅から車線数を数えて区画線を停止線まで引く
- 都道の街路樹 8.3 万本（季節で色が変わる）、電柱と電線、袖看板、屋上の塔屋・室外機、自販機・駐輪、店先の日よけ・商品、鉢植え・のぼり・カーブミラー、駅前の駐輪ラック・タクシーのりば
- 実在の場所に架空のコンビニ・コインパーキング・ガソリンスタンド
- 23 区外（神奈川・埼玉・千葉）の PLATEAU 建物、土地利用で塗り分けた地面、PLATEAU の無壁舎（デッキ・駅の上屋）
- 夜: 都市高速の道路照明、遠くの道の街灯の明るさ、幹線の車の光の帯。トーンマップを AgX + 3D LUT に

### 交通と法令

- 道路の規則を 1 つのエンジンで判定し、判定の無かった 6 つの標識を追加。自転車の側方通過（第18条第3項）などの違反
- 交通量と大型車の割合を時間帯で変え、歩行者の数を昼間人口・夜間人口から決める
- 細い両方向の道を一車線として譲り合う、自転車や右から来る車を待つ、自動運転の右折・前の車の検出を改善

### 性能

- 進行方向と速度で先の道路・建物を先読み、舗装・地形・建物の準備を Worker で行い、長いフレームを減らす
- 起動時にデータ量（約 1〜1.6 GB）を示し、確認してから読み込む
`,"../release-notes/1.3.0.en.md":`---
date: 2026-12-21
---

Updates since v1.2.0 (2026-12-19): about 35 pull requests.

- **Chiba city centre (Chiba Station)** is now drivable, with a start point in the list and on the map (macOS app too)
- **Level crossings** placed from OSM by rule, with working alarms and barriers and the stop-before-crossing rule (Road Traffic Act art. 33)
- **Railway viaducts** drawn from GSI railway centrelines
- **Japanese voices** switched to chibi-tts (mio for navigation, yamato for police)
- Chiba look-dev: monorail and trains, Port Tower, Chiba Castle, station facade, plaza lighting; shopping-street signs; buildings no longer float; sunlit/shade balance closer to photos
- **macOS app**: start map and wide map, cockpit roll/pitch, 4-step wipers and windscreen rain, bloom, motion blur, lens flare, seasonal street trees, utility poles, expressway data, tide tables, traffic-rule fixes
`,"../release-notes/1.3.0.ja.md":`---
date: 2026-12-21
---

v1.2.0（2026-12-19）からの更新です。約 35 件の PR をまとめた版で、千葉市中央区（千葉駅）が遊べるようになり、踏切と鉄道の高架が加わり、macOS アプリに Web 版の機能を多く移しました。

### 新しく遊べるもの

- **千葉市中央区（千葉駅）** が遊べる範囲に。スタート地点の一覧と地図で千葉駅を選べる（Mac アプリも）
- **踏切**: OSM から規則で置き、警報機・遮断機が動く。踏切の一時停止（道路交通法第33条）の違反も判定
- **鉄道の高架**: 地理院の鉄道中心線（橋・高架）から高架橋を描く
- **日本語の声を chibi-tts に**: ナビ・TV・通信指令などは mio、警察は yamato の声（読めないときは同梱の sanoTTS-jp）

### 街並み

- 千葉の街を写真に寄せる 6 周: 千葉都市モノレールの軌道と車両、千葉ポートタワー、千葉城、駅ビルの外壁、駅前広場の光と夜の車道、線路の盛土、林の木
- 商店街: 用途地域の無い千葉市を PLATEAU の都市計画決定情報で補い、無電柱化の地区では電柱を消し、広い歩道の奥の壁にも袖看板
- 建物の壁を地面まで下ろし、浮いて見える建物を無くす。千葉駅東口の広場を街路の高さにそろえる
- 晴れの日の日なたと影の明るさの差を写真に寄せる

### macOS アプリ

- 地図: スタート地点を地図で選ぶ画面、走行中の広域地図（Shift+O）
- 運転席: 車体のロール・ピッチに乗る視点、4 段のワイパー、フロントガラスの雨粒の物理
- 光: ブルーム、旋回まで含めたモーションブラー、レンズフレアと夜の灯りのゴースト
- 街: 街路樹の季節（葉の色・落葉）、電柱の配置、都市高速の構造データと入口・出口、気象庁の潮位表
- 交通法令: 合図・進路変更禁止・鋭い左折の判定を Web 版に合わせる。ゲームの時計と日付の土台
- 千葉で建物・ジオイド・運転席の震えを直す
`,"../release-notes/1.3.1.en.md":`---
date: 2026-12-21
---

A small fix right after v1.3.0.

- The title screen and the talk-voice button now name chibi-tts, the Japanese voice since v1.3.0
`,"../release-notes/1.3.1.ja.md":`---
date: 2026-12-21
---

v1.3.0 の直後の小さな修正です。

- タイトル画面と会話の声のボタンの説明を、v1.3.0 で替えた日本語の声 chibi-tts に合わせた（「歩行者の声（日本語 chibi-tts・約10MB）」）
`,"../release-notes/1.4.0.en.md":`---
date: 2026-12-21
---

Updates since v1.3.1: 10 pull requests.

- **What's new**: a button next to the version line on the title screen opens the release notes of every version inside the game (web and macOS app), with a dot while there is a version you haven't read
- Projecting shop signs now go on the wall facing the main street before the wall on a narrow back alley (e.g. Fujimi-hondori by Chiba Station)
- **macOS app**: loading screens for launch, start and warp; warping onto the expressway and holding the car on the deck until you accelerate, with entrance markings; tide-driven water levels, high-tide river walls with a wet line, and bridge and bank heights set from high tide; windscreen rain and wiper film fixes; street, lane-change/U-turn and in-cab rules (seat belt, lights, horn, phone) matched to the web version, and a route fold-back at staggered junctions fixed
`,"../release-notes/1.4.0.ja.md":`---
date: 2026-12-21
---

v1.3.1 からの更新です。10 件の PR をまとめた版で、ゲームの中で更新内容を読めるようになり、macOS アプリに Web 版の機能をさらに移しました。

### 新しく見られるもの

- **更新内容**: タイトル画面のバージョンの行の横に「更新内容」を付け、これまでの版のリリースノートをゲームの中で読めるようにした（Web 版・Mac アプリ）。まだ読んでいない版があるとボタンに点が付く

### 街並み

- 袖看板を、裏の細い路地の壁より表の通りに面した壁に先に掛ける（千葉駅東口の富士見本通りなど）

### macOS アプリ

- **読み込み画面**: 起動・スタート・ワープの間、Web 版と同じ文言で段階と進み具合を出す。Esc でスタートはタイトルへ、ワープは元の場所へ戻る
- **都市高速**: 移動で都市高速の地点へ飛んで床版に着地し、アクセルを踏むまでその場に保つ。入口の表示も移した
- **潮位**: 感潮の川の水面を潮位で上下させ、護岸を満潮まで立てて濡れ色を付ける。橋の桁下と岸の天端を満潮の水位で決める
- **車内**: 窓ガラスの雨粒が作り直したあとに古い場を描く不具合と、ブラー中のワイパーの膜を直した
- **交通法令**: 街路の規則（法定速度・右側通行・一方通行の逆走など）、進路変更禁止と転回禁止、運転席の規則（座席ベルト・無灯火・警音器・携帯電話）を Web 版の値に合わせた。食い違い交差点で経路が折り返し、自動運転が右側通行で記録される不具合も直した
`});function m(e){return e.map(e=>{if(e.href){let t=document.createElement(`a`);return t.href=e.href,t.target=`_blank`,t.rel=`noopener`,t.textContent=e.text,t}if(e.strong||e.code){let t=document.createElement(e.strong?`strong`:`code`);return t.textContent=e.text,t}return document.createTextNode(e.text)})}function h(e){if(e.kind===`list`){let t=document.createElement(`ul`);for(let n of e.items){let e=document.createElement(`li`);e.append(...m(n)),t.append(e)}return t}let t=document.createElement(e.kind===`heading`?`h4`:`p`);return t.append(...m(e.text)),t}function g(e){let t=document.createElement(`section`),i=document.createElement(`h3`);if(i.textContent=n(`releaseNotes.version`,{version:e.version,date:e.date}),e.version===r.version){t.classList.add(`current`);let e=document.createElement(`span`);e.className=`release-notes-current`,e.textContent=n(`releaseNotes.current`),i.append(e)}return t.append(i,...e.blocks.map(h)),t}function _(t){let n=e(),{notes:r,fallback:i}=f(p,n===`ja`?`ja`:`en`),a=t.querySelector(`#release-notes-body`),o=t.querySelector(`#release-notes-other`);o&&(o.hidden=n!==`zh`&&i.length===0),a?.replaceChildren(...r.map(g))}var v=!1;function y(){let e=document.querySelector(`#release-notes`);e&&(v||(v=!0,t(()=>{e.open&&_(e)})),_(e),e.showModal(),e.scrollTop=0)}export{y as openReleaseNotes};