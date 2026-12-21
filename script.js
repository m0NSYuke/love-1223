/* ==========================================================================
   12·23 一周年恋爱纪念册 — 动态背景与交互引擎
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Curated Memory Photos Dataset (All 13 Unique Moments)
  ------------------------------------------------------------------------ */
  const MEMORIES = [
    {
      id: 'harbin-couple',
      src: 'images/harbin-couple.jpg',
      title: '哈尔滨中央大街 · 和你贴贴',
      place: '哈尔滨 · 中央大街',
      tag: '甜蜜合照 · 哈尔滨',
      desc: '站在金黄色的俄式老建筑和“Алёнка”招牌前，你托着下巴靠在我身旁，镜头里装下的是满满的安心与偏爱。',
      categories: ['couple', 'travel'],
      orientation: 'portrait',
      position: 'center 32%',
      tape: 'pink',
      tilt: '-1.8deg'
    },
    {
      id: 'graduation-flower',
      src: 'images/graduation-flower.jpg',
      title: '戴着花环学士帽的毕业小兔',
      place: '盛夏 · 毕业季',
      tag: '毕业纪念',
      desc: '曾经在图书馆怕你毕业后就走散，结果盛夏毕业那天，我站在镜头前记录下了最明媚动人的你。',
      categories: ['campus'],
      orientation: 'portrait',
      position: 'center 12%',
      tape: 'gold',
      tilt: '1.5deg'
    },
    {
      id: 'library-nap',
      src: 'images/library-nap.jpg',
      title: '图书馆老地方 · 趴桌小憩 zZz',
      place: '起点 · 图书馆自习区',
      tag: '故事的起点',
      desc: '一切心动的原点。坐了一整个学期的熟悉角落，粉色手机在桌边充电，认真备考累了就趴着充会儿电。',
      categories: ['campus'],
      orientation: 'portrait',
      position: 'center 45%',
      tape: 'kraft',
      tilt: '-1.2deg'
    },
    {
      id: 'xian-bus',
      src: 'images/xian-bus.jpg',
      title: '西安大巴窗边 · 路过菠菜面招牌',
      place: '西安 · 旅途车窗',
      tag: '西安之旅',
      desc: '大巴车窗外闪过“西安特色面食·菠菜面”的街景，你在摇晃的车厢里安安静静地睡着了。',
      categories: ['travel'],
      orientation: 'landscape',
      position: 'center center',
      tape: 'kraft',
      tilt: '1.4deg'
    },
    {
      id: 'train-shoulder',
      src: 'images/train-shoulder.jpg',
      title: '旅途车厢里的专属移动靠枕',
      place: '出发 · 奔赴山海的路上',
      tag: '甜蜜合照 · 旅途',
      desc: '去往下一个城市的车厢里，我的肩膀永远是你随时可以靠着睡一觉的专属位置。',
      categories: ['couple', 'travel'],
      orientation: 'landscape',
      position: 'center center',
      tape: 'blue',
      tilt: '-1.6deg'
    },
    {
      id: 'lake-twilight',
      src: 'images/lake-twilight.jpg',
      title: '蓝调湖畔与晚风里的温柔一笑',
      place: '水畔 · 傍晚时分',
      tag: '旅途足迹 · 暮色',
      desc: '天色刚刚染上柔和的蓝调，微风拂过湖面与柳梢，穿着米白卫衣的你回头一笑，温柔得不像话。',
      categories: ['travel', 'daily'],
      orientation: 'portrait',
      position: 'center 22%',
      tape: 'blue',
      tilt: '1.2deg'
    },
    {
      id: 'plaid-smile',
      src: 'images/plaid-smile.jpg',
      title: '蓝白格子与闪闪发光的眼神',
      place: '晴日 · 哈尔滨同行',
      tag: '心动瞬间',
      desc: '阳光透过阳台洒在肩头，蓝白格子衬得你清澈又灵动，每一次对视都会重新心动一遍。',
      categories: ['travel', 'daily'],
      orientation: 'portrait',
      position: 'center 22%',
      tape: 'pink',
      tilt: '-1.3deg'
    },
    {
      id: 'foodie-wrap',
      src: 'images/foodie-wrap.jpg',
      title: '大口干饭的最幸福侧脸',
      place: '寻味 · 街头巷尾',
      tag: '美食搭子',
      desc: '没有什么烦恼是一顿热乎乎的美食解决不了的！看你大口吃卷饼的样子，比饭菜本身还下饭。',
      categories: ['travel', 'daily'],
      orientation: 'portrait',
      position: 'center 35%',
      tape: 'gold',
      tilt: '1.8deg'
    },
    {
      id: 'sweet-glance',
      src: 'images/sweet-glance.jpg',
      title: '单手托腮的俏皮侧目 ♡',
      place: '日常 · 心动特写',
      tag: '可爱日常',
      desc: '歪着头偷偷往旁边瞥一眼的小表情，藏着一点点古灵精怪，是我相册里百看不厌的宝藏。',
      categories: ['daily'],
      orientation: 'portrait',
      position: 'center 28%',
      tape: 'pink',
      tilt: '-1.5deg'
    },
    {
      id: 'morning-light',
      src: 'images/morning-light.jpg',
      title: '金色晨光落进被窝的早晨',
      place: '清晨 · 暖阳时刻',
      tag: '温柔日常',
      desc: '清晨的暖阳穿过窗棂照在白雪公主睡衣上，刚睡醒迷迷糊糊的样子像一帧温柔的电影画面。',
      categories: ['daily'],
      orientation: 'portrait',
      position: 'center 22%',
      tape: 'gold',
      tilt: '1.1deg'
    },
    {
      id: 'cozy-blanket',
      src: 'images/cozy-blanket.jpg',
      title: '裹紧小熊被子刷手机的赖床时光',
      place: '周末 · 被窝小世界',
      tag: '可爱日常',
      desc: '考完法硕二战之后，一定要像这样舒舒服服钻进小熊被窝里，理直气壮地赖一整天床！',
      categories: ['daily'],
      orientation: 'portrait',
      position: 'center 25%',
      tape: 'blue',
      tilt: '-1.9deg'
    },
    {
      id: 'campus-steps',
      src: 'images/campus-steps.jpg',
      title: '绿树成荫的石阶与校园微风',
      place: '校园 · 林荫小道',
      tag: '校园记忆',
      desc: '郁郁葱葱的大树下，石阶延伸到湖边，和你一起在校园里慢慢晃悠的下午总是过得特别快。',
      categories: ['campus', 'daily'],
      orientation: 'portrait',
      position: 'center 22%',
      tape: 'sage',
      tilt: '1.3deg'
    },
    {
      id: 'chibi-palm',
      src: 'images/chibi-palm.jpg',
      title: '捧在掌心戳脸蛋的小可爱',
      place: '彩蛋 · 专属小恶魔',
      tag: '掌心小可爱',
      desc: '小小一只捧在手心里，鼓着脸蛋被轻轻戳一下——不管走多远，你永远是我捧在掌心疼的小可爱。',
      categories: ['daily'],
      orientation: 'portrait',
      position: '50% 62%',
      isChibi: true,
      tape: 'pink',
      tilt: '-1.1deg'
    }
  ];

  const MEMORY_MAP = new Map(MEMORIES.map((m) => [m.id, m]));

  /* ------------------------------------------------------------------------
     2. Unified Multi-Song & Web Audio Music Box Engine
        Supports real MP3/M4A playlists (audio/manifest.json + local picker)
        and 3 built-in romantic Web Audio music-box arrangements.
  ------------------------------------------------------------------------ */
  const BUILTIN_SYNTH_TRACKS = [
    {
      id: 'bluebird-musicbox',
      type: 'synth',
      title: 'Blue Bird · 青鸟八音盒',
      artist: '致敬 丁当 · 《半是蜜糖半是伤》OST',
      badge: '青鸟主题',
      pill: '八音盒',
      quote: '✦ “Blue bird singing in the tree · 倒数三二一，向你奔赴”',
      hint: '💡 想听丁当原唱？点击下方「＋ 添加本地歌曲」可立刻导入你的 Blue Bird.mp3 试听；把 MP3 发给我还能永久同步进线上网站！',
      tempoMs: 490,
      melody: [
        // Tender lyrical G-major celesta/music-box ballad
        587.33, 739.99, 783.99, 987.77, 880.00, 783.99, 739.99, null,
        659.25, 783.99, 880.00, 987.77, 783.99, 659.25, 587.33, null,
        587.33, 783.99, 987.77, 1174.66, 1108.73, 987.77, 880.00, 783.99,
        659.25, 739.99, 783.99, 880.00, 783.99, 739.99, 587.33, null
      ],
      bass: [
        392.00, null, null, null, 329.63, null, null, null,
        261.63, null, null, null, 293.66, null, null, null,
        392.00, null, null, null, 329.63, null, null, null,
        261.63, null, 293.66, null, 392.00, null, null, null
      ]
    },
    {
      id: 'library-afternoon',
      type: 'synth',
      title: '图书馆午后 · 暖光八音盒',
      artist: '内置轻音乐 · 我们的老地方',
      badge: '序章旋律',
      pill: '八音盒',
      quote: '✦ “坐了一整个学期的老地方，藏着最安静的心动”',
      tempoMs: 540,
      melody: [
        523.25, 659.25, 783.99, 659.25, 698.46, 880.00, 783.99, null,
        698.46, 659.25, 587.33, 523.25, 587.33, 659.25, 523.25, null,
        523.25, 659.25, 783.99, 1046.50, 880.00, 783.99, 698.46, 659.25,
        587.33, 698.46, 659.25, 523.25, 587.33, 523.25, 440.00, null
      ],
      bass: [
        349.23, null, null, null, 293.66, null, null, null,
        233.08, null, null, null, 261.63, null, null, null,
        349.23, null, null, null, 293.66, null, null, null,
        233.08, null, 261.63, null, 349.23, null, null, null
      ]
    },
    {
      id: 'harbin-waltz',
      type: 'synth',
      title: '哈尔滨初雪 · 温柔圆舞曲',
      artist: '内置轻音乐 · 3/4 拍冬日星光',
      badge: '冬日圆舞',
      pill: '圆舞曲',
      quote: '✦ “中央大街的晚风里，只要靠在一起就很温暖”',
      tempoMs: 440,
      melody: [
        659.25, 783.99, 1046.50, 987.77, 880.00, 783.99,
        698.46, 880.00, 783.99, 659.25, 587.33, null,
        523.25, 659.25, 783.99, 880.00, 987.77, 1046.50,
        987.77, 880.00, 783.99, 659.25, 523.25, null
      ],
      bass: [
        261.63, 392.00, 392.00, 293.66, 440.00, 440.00,
        220.00, 329.63, 329.63, 246.94, 392.00, 392.00,
        261.63, 392.00, 392.00, 349.23, 440.00, 440.00,
        392.00, 493.88, 493.88, 261.63, 392.00, null
      ]
    }
  ];

  class UnifiedMusicPlayer {
    constructor() {
      this.tracks = [...BUILTIN_SYNTH_TRACKS];
      this.currentIndex = 0;
      this.isPlaying = false;
      this.volume = 0.75;

      // Real HTML5 Audio element for MP3/M4A tracks
      this.audio = new Audio();
      this.audio.preload = 'metadata';
      this.audio.volume = this.volume;

      // Web Audio synth state
      this.ctx = null;
      this.synthTimer = null;
      this.stepIndex = 0;

      this.listeners = new Set();
      this.bindAudioEvents();
    }

    onChange(cb) {
      this.listeners.add(cb);
    }

    emit() {
      this.listeners.forEach((cb) => cb(this));
    }

    get currentTrack() {
      return this.tracks[this.currentIndex] || this.tracks[0];
    }

    bindAudioEvents() {
      this.audio.addEventListener('timeupdate', () => this.emit());
      this.audio.addEventListener('loadedmetadata', () => this.emit());
      this.audio.addEventListener('ended', () => {
        this.next(true);
      });
      this.audio.addEventListener('error', () => {
        if (this.currentTrack && this.currentTrack.type === 'audio') {
          this.isPlaying = false;
          this.emit();
        }
      });
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    }

    playBellNote(freq, baseVol = 0.06, duration = 1.9) {
      const ctx = this.ensureContext();
      if (!ctx || !freq) return;

      const volume = Math.max(0.0001, baseVol * (this.volume / 0.75));
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const harmonicGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      harmonicGain.gain.setValueAtTime(0.0001, now);
      harmonicGain.gain.linearRampToValueAtTime(volume * 0.2, now + 0.014);
      harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      gain.connect(ctx.destination);
      harmonicGain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.05);
      harmonic.stop(now + duration + 0.05);
    }

    playChime() {
      if (!this.isPlaying) return;
      [659.25, 783.99, 1046.5].forEach((freq, i) => {
        setTimeout(() => this.playBellNote(freq, 0.04, 1.15), i * 90);
      });
    }

    stopAllInternal() {
      if (this.synthTimer) {
        clearTimeout(this.synthTimer);
        this.synthTimer = null;
      }
      if (!this.audio.paused) {
        this.audio.pause();
      }
    }

    startSynth(track) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const tick = () => {
        if (!this.isPlaying || this.currentTrack !== track) return;
        const mFreq = track.melody[this.stepIndex % track.melody.length];
        const bFreq = track.bass[this.stepIndex % track.bass.length];
        if (mFreq) this.playBellNote(mFreq, 0.055, 2.0);
        if (bFreq) this.playBellNote(bFreq, 0.03, 2.5);
        this.stepIndex += 1;
        this.synthTimer = setTimeout(tick, track.tempoMs || 520);
      };
      tick();
    }

    play() {
      const track = this.currentTrack;
      if (!track) return;
      this.stopAllInternal();
      this.isPlaying = true;

      if (track.type === 'audio') {
        if (this.audio.src !== new URL(track.src, window.location.href).href) {
          this.audio.src = track.src;
        }
        this.audio.volume = this.volume;
        const playPromise = this.audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            this.isPlaying = false;
            this.emit();
          });
        }
      } else {
        this.startSynth(track);
      }
      this.emit();
    }

    pause() {
      this.isPlaying = false;
      this.stopAllInternal();
      this.emit();
    }

    togglePlay() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
      return this.isPlaying;
    }

    selectTrack(index, autoPlay = true) {
      if (index < 0 || index >= this.tracks.length) return;
      const wasPlaying = this.isPlaying;
      this.stopAllInternal();
      this.currentIndex = index;
      this.stepIndex = 0;

      const track = this.currentTrack;
      if (track.type === 'audio') {
        this.audio.src = track.src;
        this.audio.currentTime = 0;
      }

      if (autoPlay || wasPlaying) {
        this.play();
      } else {
        this.isPlaying = false;
        this.emit();
      }
    }

    next(autoPlay = true) {
      const nextIdx = (this.currentIndex + 1) % this.tracks.length;
      this.selectTrack(nextIdx, autoPlay);
    }

    prev(autoPlay = true) {
      const prevIdx = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
      this.selectTrack(prevIdx, autoPlay);
    }

    setVolume(v) {
      this.volume = Math.min(1, Math.max(0, v));
      this.audio.volume = this.volume;
    }

    seekPercent(pct) {
      const track = this.currentTrack;
      if (!track || track.type !== 'audio' || !this.audio.duration) return;
      this.audio.currentTime = (pct / 100) * this.audio.duration;
      this.emit();
    }

    prependAudioTracks(newTracks, autoSelectFirst = false) {
      if (!newTracks.length) return;
      this.tracks = [...newTracks, ...this.tracks];
      if (autoSelectFirst) {
        this.selectTrack(0, true);
      } else {
        this.currentIndex = 0;
        this.emit();
      }
    }

    async loadManifest() {
      try {
        const res = await fetch('audio/manifest.json', { cache: 'no-cache' });
        if (!res.ok) return;
        const data = await res.json();
        if (data && Array.isArray(data.tracks) && data.tracks.length > 0) {
          const remoteTracks = data.tracks
            .filter((t) => t && t.src)
            .map((t, idx) => ({
              id: t.id || `remote-${idx}`,
              type: 'audio',
              title: t.title || '浪漫歌曲',
              artist: t.artist || '专属歌单',
              badge: t.badge || '原唱歌曲',
              pill: '原唱',
              quote: t.quote || '✦ “与你一起听过的旋律，都是最甜的纪念”',
              src: t.src
            }));
          if (remoteTracks.length > 0) {
            this.prependAudioTracks(remoteTracks, false);
          }
        }
      } catch {
        // Offline file:// preview or empty manifest — gracefully keep built-in music boxes
      }
    }
  }

  const musicBox = new UnifiedMusicPlayer();

  /* ------------------------------------------------------------------------
     3. Full-Screen Dynamic Canvas Background (Sakura / Snow / Starlight + Fireworks)
  ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const MOODS = [
    { key: 'sakura', icon: '🌸', label: '落樱' },
    { key: 'snow', icon: '❄️', label: '初雪' },
    { key: 'starlight', icon: '✨', label: '星光' }
  ];
  let currentMoodIndex = 0;

  const floatingParticles = [];
  const sparkleParticles = [];
  const fireworkParticles = [];
  const bokehOrbs = [];

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFloatingParticle(randomY = false) {
    const mood = MOODS[currentMoodIndex].key;
    const isSnow = mood === 'snow';
    const isStar = mood === 'starlight';

    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 80,
      size: isSnow ? 3.5 + Math.random() * 5.5 : isStar ? 2.5 + Math.random() * 4.5 : 5.5 + Math.random() * 7.5,
      speedY: isSnow ? 0.45 + Math.random() * 0.85 : isStar ? 0.25 + Math.random() * 0.45 : 0.55 + Math.random() * 0.9,
      speedX: (Math.random() - 0.5) * 0.65,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      swayAmp: 0.35 + Math.random() * 0.85,
      swayFreq: 0.008 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.38 + Math.random() * 0.46,
      hueShift: Math.random()
    };
  }

  function initBackgroundEntities() {
    floatingParticles.length = 0;
    bokehOrbs.length = 0;

    const count = Math.min(48, Math.max(24, Math.floor(width / 32)));
    for (let i = 0; i < count; i++) {
      floatingParticles.push(createFloatingParticle(true));
    }

    for (let i = 0; i < 12; i++) {
      bokehOrbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 22 + Math.random() * 55,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.1 - Math.random() * 0.2,
        alpha: 0.08 + Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function drawSakuraPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    const scaleX = 0.65 + 0.35 * Math.abs(Math.cos(p.phase));
    ctx.scale(scaleX, 1);

    const s = p.size;
    const grad = ctx.createLinearGradient(0, -s, 0, s);
    if (p.hueShift > 0.45) {
      grad.addColorStop(0, `rgba(255, 226, 235, ${p.opacity})`);
      grad.addColorStop(1, `rgba(244, 159, 182, ${p.opacity * 0.9})`);
    } else {
      grad.addColorStop(0, `rgba(255, 240, 245, ${p.opacity})`);
      grad.addColorStop(1, `rgba(248, 186, 200, ${p.opacity * 0.88})`);
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.7, s * 0.85, s * 0.5, 0, s);
    ctx.bezierCurveTo(-s * 0.85, s * 0.5, -s * 0.9, -s * 0.7, 0, -s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSnowflake(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.strokeStyle = `rgba(176, 210, 240, ${p.opacity})`;
    ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * 0.9})`;
    ctx.lineWidth = 1.25;

    const r = p.size;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(r * 0.25, -r * 0.75);
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(-r * 0.25, -r * 0.75);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawStar(x, y, r, color, alpha, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawMiniHeart(x, y, size, color, alpha, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.4);
    ctx.bezierCurveTo(s * 1.2, -s * 0.8, s * 2.1, s * 0.7, 0, s * 2.1);
    ctx.bezierCurveTo(-s * 2.1, s * 0.7, -s * 1.2, -s * 0.8, 0, s * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnClickBurst(x, y, count = 10) {
    const colors = ['#eb849e', '#f4b1c3', '#e5b276', '#d998c9', '#f8cad6'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 1.1 + Math.random() * 2.5;
      sparkleParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 4 + Math.random() * 4.5,
        alpha: 0.95,
        decay: 0.018 + Math.random() * 0.014,
        color: colors[i % colors.length],
        kind: i % 2 === 0 ? 'heart' : 'star',
        rotation: (Math.random() - 0.5) * 0.8
      });
    }
  }

  function spawnFireworkExplosion(cx, cy) {
    const palette = ['#f08ba5', '#f7b9c8', '#ecc082', '#f9d89c', '#dfb1e8', '#ffffff'];
    const total = 34;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 3.8;
      fireworkParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.032,
        drag: 0.985,
        size: 3.5 + Math.random() * 4.5,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.01,
        color: palette[Math.floor(Math.random() * palette.length)],
        kind: Math.random() > 0.65 ? 'heart' : 'star'
      });
    }
  }

  let frameTime = 0;
  function animateCanvas() {
    if (!ctx) return;
    frameTime += 0.016;
    ctx.clearRect(0, 0, width, height);

    const mood = MOODS[currentMoodIndex].key;

    // 1. Soft Luminous Bokeh Orbs
    for (const orb of bokehOrbs) {
      orb.x += orb.vx;
      orb.y += orb.vy;
      orb.phase += 0.012;
      if (orb.y < -orb.r * 2) {
        orb.y = height + orb.r * 2;
        orb.x = Math.random() * width;
      }
      if (orb.x < -orb.r * 2) orb.x = width + orb.r;
      if (orb.x > width + orb.r * 2) orb.x = -orb.r;

      const pulseAlpha = orb.alpha * (0.75 + 0.25 * Math.sin(orb.phase));
      const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      if (mood === 'snow') {
        grad.addColorStop(0, `rgba(210, 234, 255, ${pulseAlpha})`);
        grad.addColorStop(1, 'rgba(210, 234, 255, 0)');
      } else if (mood === 'starlight') {
        grad.addColorStop(0, `rgba(255, 224, 180, ${pulseAlpha * 1.15})`);
        grad.addColorStop(1, 'rgba(255, 224, 180, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 212, 226, ${pulseAlpha})`);
        grad.addColorStop(1, 'rgba(255, 212, 226, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Floating Petals / Snowflakes / Stars
    for (let i = 0; i < floatingParticles.length; i++) {
      const p = floatingParticles[i];
      p.phase += p.swayFreq;
      p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
      p.y += p.speedY;
      p.angle += p.spin;

      if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
        floatingParticles[i] = createFloatingParticle(false);
        continue;
      }

      if (mood === 'snow') {
        drawSnowflake(p);
      } else if (mood === 'starlight') {
        const twinkle = p.opacity * (0.5 + 0.5 * Math.sin(frameTime * 3 + p.phase * 5));
        const col = p.hueShift > 0.5 ? '#e8b674' : '#eb8aa3';
        if (p.hueShift > 0.8) {
          drawMiniHeart(p.x, p.y, p.size * 1.05, '#ef96ad', twinkle, p.angle * 0.3);
        } else {
          drawStar(p.x, p.y, p.size * 1.4, col, twinkle, p.angle);
        }
      } else {
        drawSakuraPetal(p);
      }
    }

    // 3. Mouse & Click Sparkles / Mini Hearts
    for (let i = sparkleParticles.length - 1; i >= 0; i--) {
      const s = sparkleParticles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.02;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparkleParticles.splice(i, 1);
        continue;
      }

      if (s.kind === 'heart') {
        drawMiniHeart(s.x, s.y, s.size, s.color, s.alpha, s.rotation);
      } else {
        drawStar(s.x, s.y, s.size, s.color, s.alpha, s.rotation);
      }
    }

    // 4. Celebration Fireworks
    for (let i = fireworkParticles.length - 1; i >= 0; i--) {
      const f = fireworkParticles[i];
      f.vx *= f.drag;
      f.vy *= f.drag;
      f.vy += f.gravity;
      f.x += f.vx;
      f.y += f.vy;
      f.alpha -= f.decay;

      if (f.alpha <= 0) {
        fireworkParticles.splice(i, 1);
        continue;
      }

      if (f.kind === 'heart') {
        drawMiniHeart(f.x, f.y, f.size, f.color, f.alpha);
      } else {
        drawStar(f.x, f.y, f.size * 1.35, f.color, f.alpha);
      }
    }

    requestAnimationFrame(animateCanvas);
  }

  if (canvas && ctx) {
    resizeCanvas();
    initBackgroundEntities();
    requestAnimationFrame(animateCanvas);
    window.addEventListener('resize', () => {
      resizeCanvas();
      initBackgroundEntities();
    });
  }

  // Subtle pointer trail (throttled for elegance)
  let lastTrailTime = 0;
  window.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - lastTrailTime < 55) return;
    lastTrailTime = now;
    if (sparkleParticles.length > 90) return;

    const colors = ['#f2a0b5', '#e9be83', '#f7c5d3'];
    sparkleParticles.push({
      x: e.clientX + (Math.random() - 0.5) * 8,
      y: e.clientY + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -0.4 - Math.random() * 0.6,
      size: 3.5 + Math.random() * 3,
      alpha: 0.72,
      decay: 0.022,
      color: colors[Math.floor(Math.random() * colors.length)],
      kind: Math.random() > 0.72 ? 'heart' : 'star',
      rotation: Math.random() * Math.PI
    });
  }, { passive: true });

  // Gentle click petal/heart bloom on non-button backgrounds
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a, label, input, .lightbox, .paper-note-wrapper, .envelope, .music-drawer')) return;
    spawnClickBurst(e.clientX, e.clientY, 8);
  });

  /* ------------------------------------------------------------------------
     4. Header Controls: Mood Switcher & Music Box Toggle
  ------------------------------------------------------------------------ */
  const moodToggle = document.getElementById('moodToggle');
  const moodIcon = document.getElementById('moodIcon');
  const moodLabel = document.getElementById('moodLabel');

  if (moodToggle) {
    moodToggle.addEventListener('click', () => {
      currentMoodIndex = (currentMoodIndex + 1) % MOODS.length;
      const mood = MOODS[currentMoodIndex];
      document.body.setAttribute('data-theme-mood', mood.key);
      if (moodIcon) moodIcon.textContent = mood.icon;
      if (moodLabel) moodLabel.textContent = mood.label;
      initBackgroundEntities();
      const rect = moodToggle.getBoundingClientRect();
      spawnClickBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    });
  }

  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const musicDrawer = document.getElementById('musicDrawer');
  const musicDrawerClose = document.getElementById('musicDrawerClose');
  const musicModeBadge = document.getElementById('musicModeBadge');
  const musicTrackTitle = document.getElementById('musicTrackTitle');
  const musicTrackArtist = document.getElementById('musicTrackArtist');
  const musicLyricQuote = document.getElementById('musicLyricQuote');
  const musicCurrentTime = document.getElementById('musicCurrentTime');
  const musicDuration = document.getElementById('musicDuration');
  const musicSeek = document.getElementById('musicSeek');
  const musicPlayBtn = document.getElementById('musicPlayBtn');
  const musicPrevBtn = document.getElementById('musicPrevBtn');
  const musicNextBtn = document.getElementById('musicNextBtn');
  const musicVolume = document.getElementById('musicVolume');
  const musicStatusTip = document.getElementById('musicStatusTip');
  const musicPlaylist = document.getElementById('musicPlaylist');
  const musicFileInput = document.getElementById('musicFileInput');

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function renderMusicPlayerUI() {
    const track = musicBox.currentTrack;
    if (!track) return;

    if (musicToggle) {
      musicToggle.classList.toggle('is-playing', musicBox.isPlaying);
    }
    if (musicDrawer) {
      musicDrawer.classList.toggle('is-playing', musicBox.isPlaying);
    }
    if (musicLabel) {
      musicLabel.textContent = musicBox.isPlaying ? '播放中' : '音乐盒';
    }
    if (musicModeBadge) musicModeBadge.textContent = track.badge || '浪漫歌单';
    if (musicTrackTitle) musicTrackTitle.textContent = track.title;
    if (musicTrackArtist) musicTrackArtist.textContent = track.artist;
    if (musicLyricQuote) musicLyricQuote.textContent = track.quote || '';

    if (track.type === 'audio') {
      const cur = musicBox.audio.currentTime || 0;
      const dur = musicBox.audio.duration || 0;
      if (musicCurrentTime) musicCurrentTime.textContent = formatAudioTime(cur);
      if (musicDuration) musicDuration.textContent = dur ? formatAudioTime(dur) : '--:--';
      if (musicSeek) {
        musicSeek.disabled = !dur;
        musicSeek.value = dur ? String(Math.min(100, (cur / dur) * 100)) : '0';
      }
    } else {
      if (musicCurrentTime) musicCurrentTime.textContent = musicBox.isPlaying ? '♪' : '0:00';
      if (musicDuration) musicDuration.textContent = '循环';
      if (musicSeek) {
        musicSeek.disabled = true;
        musicSeek.value = musicBox.isPlaying ? '100' : '0';
      }
    }

    if (musicStatusTip) {
      if (track.hint) {
        musicStatusTip.textContent = track.hint;
        musicStatusTip.hidden = false;
      } else {
        musicStatusTip.hidden = true;
      }
    }

    if (musicPlaylist) {
      musicPlaylist.innerHTML = '';
      musicBox.tracks.forEach((item, idx) => {
        const li = document.createElement('li');
        const active = idx === musicBox.currentIndex;
        li.innerHTML = `
          <button type="button" class="playlist-item ${active ? 'is-active' : ''}" data-track-idx="${idx}" role="option" aria-selected="${active}">
            <span class="playlist-item-info">
              <span class="playlist-item-title">${item.title}</span>
              <span class="playlist-item-sub">${item.artist}</span>
            </span>
            <span class="playlist-item-pill">${active && musicBox.isPlaying ? '播放中' : (item.pill || '歌曲')}</span>
          </button>
        `;
        musicPlaylist.appendChild(li);
      });
    }
  }

  function setDrawerOpen(open) {
    if (!musicDrawer || !musicToggle) return;
    musicDrawer.classList.toggle('is-open', open);
    musicDrawer.setAttribute('aria-hidden', String(!open));
    musicToggle.setAttribute('aria-expanded', String(open));
  }

  musicBox.onChange(renderMusicPlayerUI);
  renderMusicPlayerUI();
  musicBox.loadManifest();

  if (musicToggle) {
    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !musicDrawer.classList.contains('is-open');
      setDrawerOpen(willOpen);
    });
  }

  if (musicDrawer) {
    musicDrawer.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  if (musicDrawerClose) {
    musicDrawerClose.addEventListener('click', (e) => {
      e.stopPropagation();
      setDrawerOpen(false);
    });
  }

  document.addEventListener('click', (e) => {
    if (!musicDrawer || !musicDrawer.classList.contains('is-open')) return;
    if (e.target.closest('#musicDrawer') || e.target.closest('#musicToggle')) return;
    setDrawerOpen(false);
  });

  if (musicPlayBtn) {
    musicPlayBtn.addEventListener('click', () => {
      musicBox.togglePlay();
    });
  }

  if (musicPrevBtn) {
    musicPrevBtn.addEventListener('click', () => musicBox.prev(true));
  }

  if (musicNextBtn) {
    musicNextBtn.addEventListener('click', () => musicBox.next(true));
  }

  if (musicSeek) {
    musicSeek.addEventListener('input', () => {
      musicBox.seekPercent(Number(musicSeek.value));
    });
  }

  if (musicVolume) {
    musicVolume.addEventListener('input', () => {
      musicBox.setVolume(Number(musicVolume.value) / 100);
    });
  }

  if (musicPlaylist) {
    musicPlaylist.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.target.closest('[data-track-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.trackIdx);
      if (idx === musicBox.currentIndex) {
        musicBox.togglePlay();
      } else {
        musicBox.selectTrack(idx, true);
      }
    });
  }

  if (musicFileInput) {
    musicFileInput.addEventListener('change', () => {
      const files = Array.from(musicFileInput.files || []);
      if (!files.length) return;
      const uploadedTracks = files.map((file, i) => {
        const cleanName = file.name.replace(/\.[^.]+$/, '');
        const isBlueBird = /blue\s*bird/i.test(cleanName);
        return {
          id: `local-${Date.now()}-${i}`,
          type: 'audio',
          title: isBlueBird ? 'Blue Bird' : cleanName,
          artist: isBlueBird ? '丁当 · 《半是蜜糖半是伤》OST（本地导入）' : '本地导入歌曲',
          badge: '本地歌曲',
          pill: '原唱',
          quote: isBlueBird
            ? '✦ “Blue bird singing in the tree · 倒数三二一，向你奔赴”'
            : '✦ “这一刻的旋律，属于我们的一周年 ♡”',
          src: URL.createObjectURL(file)
        };
      });
      musicBox.prependAudioTracks(uploadedTracks, true);
      musicFileInput.value = '';
    });
  }

  /* ------------------------------------------------------------------------
     5. Live 1st Anniversary Timer (Since 2025.12.23)
  ------------------------------------------------------------------------ */
  const START_DATE = new Date(2025, 11, 23, 0, 0, 0); // 2025-12-23 local midnight
  const ONE_YEAR_DATE = new Date(2026, 11, 23, 0, 0, 0); // 2026-12-23

  const daysEl = document.getElementById('daysNum');
  const hoursEl = document.getElementById('hoursNum');
  const minsEl = document.getElementById('minsNum');
  const secsEl = document.getElementById('secsNum');
  const statusTagEl = document.getElementById('annivStatusTag');
  const progressFillEl = document.getElementById('yearProgressFill');

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function updateLoveTimer() {
    const now = new Date();
    const diffMs = Math.max(0, now.getTime() - START_DATE.getTime());

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = pad2(hours);
    if (minsEl) minsEl.textContent = pad2(mins);
    if (secsEl) secsEl.textContent = pad2(secs);

    const totalYearMs = ONE_YEAR_DATE.getTime() - START_DATE.getTime();
    const ratio = Math.min(100, Math.max(2, (diffMs / totalYearMs) * 100));
    if (progressFillEl) {
      progressFillEl.style.width = `${ratio.toFixed(1)}%`;
    }

    if (statusTagEl) {
      const remainingMs = ONE_YEAR_DATE.getTime() - now.getTime();
      if (remainingMs > 0) {
        const daysLeft = Math.ceil(remainingMs / 86400000);
        statusTagEl.textContent = `距一周年纪念日还有 ${daysLeft} 天 ♡`;
      } else if (days === 365) {
        statusTagEl.textContent = '🎉 今天是一周年纪念日快乐 ♡';
      } else {
        statusTagEl.textContent = '🎉 一周年快乐 · 迈向第二年 ♡';
      }
    }
  }

  updateLoveTimer();
  setInterval(updateLoveTimer, 1000);

  /* ------------------------------------------------------------------------
     6. Interactive 3D Folded Paper Note ("同学，能不能认识一下？")
  ------------------------------------------------------------------------ */
  const paperNote = document.getElementById('paperNote');
  const toggleNoteBtn = document.getElementById('toggleNoteBtn');
  const stampReplyBtn = document.getElementById('stampReplyBtn');
  const loveStamp = document.getElementById('loveStamp');

  function setNoteOpen(open) {
    if (!paperNote) return;
    paperNote.classList.toggle('is-open', open);
    paperNote.setAttribute('aria-expanded', String(open));
    if (open) {
      musicBox.playChime();
      const rect = paperNote.getBoundingClientRect();
      spawnClickBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.4, 16);
    }
  }

  if (paperNote) {
    paperNote.addEventListener('click', (e) => {
      if (e.target.closest('#stampReplyBtn')) return;
      if (!paperNote.classList.contains('is-open')) {
        setNoteOpen(true);
      }
    });

    paperNote.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setNoteOpen(!paperNote.classList.contains('is-open'));
      }
    });
  }

  if (toggleNoteBtn) {
    toggleNoteBtn.addEventListener('click', () => {
      setNoteOpen(!paperNote.classList.contains('is-open'));
    });
  }

  if (stampReplyBtn && loveStamp) {
    stampReplyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      loveStamp.classList.add('is-stamped');
      loveStamp.setAttribute('aria-hidden', 'false');
      stampReplyBtn.innerHTML = '<span>已盖章生效 · 想认识你一辈子 ♡</span>';
      musicBox.playChime();
      const rect = stampReplyBtn.getBoundingClientRect();
      spawnClickBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
    });
  }

  /* ------------------------------------------------------------------------
     7. Polaroid Memory Wall Generation, Filters & Heart Likes
  ------------------------------------------------------------------------ */
  const polaroidWall = document.getElementById('polaroidWall');
  const LIKES_STORAGE_KEY = 'love_anniv_likes_v1';
  let likedSet = new Set();

  try {
    const saved = JSON.parse(localStorage.getItem(LIKES_STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) likedSet = new Set(saved);
  } catch {
    likedSet = new Set();
  }

  function saveLikes() {
    try {
      localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify([...likedSet]));
    } catch {
      // Ignore storage restrictions
    }
  }

  function renderGallery() {
    if (!polaroidWall) return;
    polaroidWall.innerHTML = '';

    MEMORIES.forEach((item) => {
      const card = document.createElement('article');
      card.className = `gallery-card ${item.orientation === 'landscape' ? 'gallery-card--landscape' : ''}`;
      card.style.setProperty('--tilt', item.tilt);
      card.dataset.categories = item.categories.join(',');

      const isLiked = likedSet.has(item.id);

      card.innerHTML = `
        <span class="washi-tape washi-tape--${item.tape}" aria-hidden="true"></span>
        <button type="button" class="gallery-photo-btn" data-lightbox-id="${item.id}" aria-label="查看大图：${item.title}">
          <img
            src="${item.src}"
            alt="${item.title}"
            loading="lazy"
            class="${item.isChibi ? 'img-chibi-crop' : ''}"
            style="object-position: ${item.position};"
          />
        </button>
        <div class="gallery-card-footer">
          <div class="gallery-meta-text">
            <h3 class="gallery-title">${item.title}</h3>
            <span class="gallery-place">${item.place}</span>
          </div>
          <button type="button" class="like-heart-btn ${isLiked ? 'is-liked' : ''}" data-like-id="${item.id}" aria-label="点亮爱心" aria-pressed="${isLiked}">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      `;

      polaroidWall.appendChild(card);
    });
  }

  renderGallery();

  // Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      const cards = polaroidWall ? polaroidWall.querySelectorAll('.gallery-card') : [];
      cards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(',');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Like Button Delegation
  if (polaroidWall) {
    polaroidWall.addEventListener('click', (e) => {
      const likeBtn = e.target.closest('.like-heart-btn');
      if (!likeBtn) return;
      const id = likeBtn.dataset.likeId;
      const svg = likeBtn.querySelector('svg');

      if (likedSet.has(id)) {
        likedSet.delete(id);
        likeBtn.classList.remove('is-liked');
        likeBtn.setAttribute('aria-pressed', 'false');
        if (svg) svg.setAttribute('fill', 'none');
      } else {
        likedSet.add(id);
        likeBtn.classList.add('is-liked');
        likeBtn.setAttribute('aria-pressed', 'true');
        if (svg) svg.setAttribute('fill', 'currentColor');
        const rect = likeBtn.getBoundingClientRect();
        spawnClickBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
      }
      saveLikes();
    });
  }

  /* ------------------------------------------------------------------------
     8. Full-Screen Photo Lightbox (Works From Hero, Chapters, Postcards & Wall)
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');

  let currentLightboxIdx = 0;

  function showLightboxAt(index) {
    const safeIdx = (index + MEMORIES.length) % MEMORIES.length;
    currentLightboxIdx = safeIdx;
    const item = MEMORIES[safeIdx];
    if (!item) return;

    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
    }
    if (lightboxTag) lightboxTag.textContent = item.tag;
    if (lightboxCounter) lightboxCounter.textContent = `${safeIdx + 1} / ${MEMORIES.length}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
  }

  function openLightboxById(id) {
    const idx = MEMORIES.findIndex((m) => m.id === id);
    if (idx === -1 || !lightbox) return;
    showLightboxAt(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-id]');
    if (!trigger) return;
    if (e.target.closest('.like-heart-btn')) return;
    openLightboxById(trigger.dataset.lightboxId);
  });

  document.addEventListener('keydown', (e) => {
    // Allow Enter/Space on focusable figures with data-lightbox-id
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.dataset?.lightboxId) {
      e.preventDefault();
      openLightboxById(document.activeElement.dataset.lightboxId);
      return;
    }

    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxAt(currentLightboxIdx - 1);
    if (e.key === 'ArrowRight') showLightboxAt(currentLightboxIdx + 1);
  });

  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxAt(currentLightboxIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxAt(currentLightboxIdx + 1));

  /* ------------------------------------------------------------------------
     9. 法硕二战上岸祈愿 & 烟花庆祝 (Exam Celebration)
  ------------------------------------------------------------------------ */
  const celebrateBtn = document.getElementById('celebrateBtn');
  const wishCounterText = document.getElementById('wishCounterText');
  const wishLanternLayer = document.getElementById('wishLanternLayer');

  const WISH_MESSAGES = [
    '法硕二战必上岸，一志愿稳稳拿捏 ✨',
    '17:00 交卷快乐！今晚只管好好放松 🍰',
    '2025.12.23 — 2026.12.23 一周年快乐 ♡',
    '永远站在你身后的图书馆同学 💌',
    '从西安、乐山到哈尔滨，下一站继续出发 ✈️',
    '愿你平安喜乐，万事顺遂，好消息如约而至 🌸',
    '谢谢你那天在图书馆等了我一下午 ♡'
  ];

  let wishLaunchCount = 0;

  function launchWishLanterns() {
    if (!wishLanternLayer) return;
    const count = 4;
    const isWide = window.innerWidth >= 1080;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'wish-lantern';
        const msg = WISH_MESSAGES[(wishLaunchCount * count + i) % WISH_MESSAGES.length];
        el.textContent = msg;
        if (isWide) {
          // Frame the letter gracefully on left & right margins without clipping or blocking reading
          if (i % 2 === 0) {
            el.style.left = `${2 + Math.random() * 6}%`;
          } else {
            el.style.right = `${2 + Math.random() * 5}%`;
          }
        } else {
          el.style.left = `${6 + Math.random() * 24}%`;
        }
        const sway = (Math.random() > 0.5 ? 1 : -1) * (10 + Math.random() * 18);
        const duration = 6.8 + Math.random() * 2.4;
        el.style.setProperty('--sway', `${sway}px`);
        el.style.setProperty('--duration', `${duration}s`);
        wishLanternLayer.appendChild(el);
        setTimeout(() => el.remove(), duration * 1000 + 200);
      }, i * 420);
    }
  }

  function launchCelebrationFireworks() {
    const spots = [
      [width * 0.25, height * 0.28],
      [width * 0.72, height * 0.24],
      [width * 0.5, height * 0.34],
      [width * 0.35, height * 0.44],
      [width * 0.66, height * 0.42]
    ];
    spots.forEach(([x, y], idx) => {
      setTimeout(() => spawnFireworkExplosion(x, y), idx * 260);
    });
    launchWishLanterns();
    musicBox.playChime();
  }

  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      wishLaunchCount += 1;
      launchCelebrationFireworks();
      if (wishCounterText) {
        wishCounterText.textContent = `已为你放飞第 ${wishLaunchCount} 轮法硕上岸祈愿与一周年烟花 ✨ 好运一定加倍奔向你！`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Interactive Wax-Sealed Love Letter Envelope
  ------------------------------------------------------------------------ */
  const envelopeContainer = document.getElementById('envelopeContainer');
  const loveEnvelope = document.getElementById('loveEnvelope');
  const letterSheet = document.getElementById('letterSheet');
  const closeLetterBtn = document.getElementById('closeLetterBtn');

  function openLoveLetter() {
    if (!envelopeContainer) return;
    envelopeContainer.classList.add('is-opened');
    if (loveEnvelope) loveEnvelope.setAttribute('aria-expanded', 'true');
    if (letterSheet) letterSheet.setAttribute('aria-hidden', 'false');
    musicBox.playChime();
    spawnFireworkExplosion(width * 0.5, height * 0.35);
    setTimeout(() => {
      envelopeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 280);
  }

  function closeLoveLetter() {
    if (!envelopeContainer) return;
    envelopeContainer.classList.remove('is-opened');
    if (loveEnvelope) loveEnvelope.setAttribute('aria-expanded', 'false');
    if (letterSheet) letterSheet.setAttribute('aria-hidden', 'true');
  }

  if (loveEnvelope) {
    loveEnvelope.addEventListener('click', openLoveLetter);
    loveEnvelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLoveLetter();
      }
    });
  }

  if (closeLetterBtn) {
    closeLetterBtn.addEventListener('click', closeLoveLetter);
  }

  /* ------------------------------------------------------------------------
     11. Cute Floating Palm-Sized Chibi Companion
  ------------------------------------------------------------------------ */
  const chibiBtn = document.getElementById('chibiBtn');
  const chibiBubble = document.getElementById('chibiBubble');
  const chibiBubbleText = document.getElementById('chibiBubbleText');

  const CHIBI_WHISPERS = [
    '法硕二战辛苦啦！今天只管开开心心吃大餐 🍰',
    '同学，能不能再认识你一辈子呀？♡',
    '12 月 23 日去接水那一下，是我最幸运的瞬间！',
    '戳戳脸蛋～不许再想考卷啦，你已经超棒了 ✨',
    '西安、乐山、哈尔滨…下一站你想去哪儿玩？✈️',
    '考完研一定要钻进小熊被窝睡个大懒觉 🐻',
    '图书馆老地方的缘分，要一直延续到白头哦 ♡',
    '一周年快乐！永远偏爱我的掌心小可爱 💕'
  ];

  let chibiIdx = 0;
  let chibiHideTimer = null;

  function showChibiWhisper(text, duration = 4200) {
    if (!chibiBubble || !chibiBubbleText) return;
    chibiBubbleText.textContent = text;
    chibiBubble.classList.add('is-visible');
    if (chibiHideTimer) clearTimeout(chibiHideTimer);
    chibiHideTimer = setTimeout(() => {
      chibiBubble.classList.remove('is-visible');
    }, duration);
  }

  if (chibiBtn) {
    chibiBtn.addEventListener('click', () => {
      const msg = CHIBI_WHISPERS[chibiIdx % CHIBI_WHISPERS.length];
      chibiIdx += 1;
      showChibiWhisper(msg, 4600);
      const rect = chibiBtn.getBoundingClientRect();
      spawnClickBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    });

    // Gentle welcoming wave shortly after page loads
    setTimeout(() => {
      showChibiWhisper('考完法硕辛苦啦！点点我收下悄悄话 ♡', 4800);
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     12. Scroll Reveal & Active Navigation Tracking
  ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
    }
  }, { passive: true });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav highlight & route ribbon highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window && navLinks.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  const routeStops = document.querySelectorAll('.route-stop[data-stop]');
  routeStops.forEach((stop) => {
    stop.addEventListener('click', () => {
      routeStops.forEach((s) => s.classList.remove('is-active'));
      stop.classList.add('is-active');
    });
  });

  // Expose tiny helper for debugging or verification if needed
  window.__LOVE_MEMORIES__ = MEMORY_MAP;
})();
