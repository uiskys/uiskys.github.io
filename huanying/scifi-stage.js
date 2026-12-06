/* 方案班幻影AI · AUTO CUT（去机器版本 · 32秒高燃动感节奏版）
 * 升级亮点：
 *   - 动感科技节奏 BGM（默认自动选高燃科技轨 b01/b02/b76，平滑淡入 + 节拍律动 + WebAudio 科技音效）
 *   - 全程拉长至 ~32 秒（8 步 × 5 拍 × 800ms），每拍多束彩色能量彗星 + 粒子星尘 + 落点同心涟漪
 *   - PROGRAM MONITOR 随节拍切换真实分镜画面 + 微推镜节拍脉动 + 金色扫描光幕横扫监看屏与时间轴
 *   - 顶栏完整还原：< 返回 | LUME 光剪 · AUTO CUT | ● 自动剪辑中 X/8 + 剩余时间 | 9:16 | 🔊 | ⛶ 退出全屏 | 直接看成片
 *   - 跑完第 8 步验收后自动切进最终成片播放页（#res + #fvid）
 */
(function () {
  'use strict';

  const CSS = `
    #hb-scifi{position:fixed;inset:0;z-index:9998;background:#070811;color:#e6eaf7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC",sans-serif;display:flex;flex-direction:column;overflow:hidden;user-select:none;opacity:0;transition:opacity .26s ease}
    #hb-scifi.on{opacity:1}
    #hb-scifi.out{opacity:0;pointer-events:none}
    #hb-scifi.embedded{position:relative;inset:auto;z-index:20;height:740px;border-radius:16px;border:1px solid rgba(139,92,246,.28);box-shadow:0 20px 60px rgba(0,0,0,.5);margin-bottom:14px}
    #hb-scifi::before{content:"";position:absolute;inset:0;background:
      radial-gradient(ellipse 65% 45% at 20% 12%,rgba(99,102,241,.18),transparent 70%),
      radial-gradient(ellipse 55% 45% at 82% 18%,rgba(236,72,153,.13),transparent 70%);
      pointer-events:none;z-index:0}

    .sf-top{position:relative;z-index:3;height:46px;padding:0 14px;background:rgba(13,14,25,.95);border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between;gap:10px}
    .sf-top::after{content:"";position:absolute;left:0;bottom:-1px;height:2.5px;width:var(--sf-p,0%);background:linear-gradient(90deg,#38bdf8,#818cf8,#ec4899,#fbbf24);box-shadow:0 0 14px rgba(168,85,247,.9);transition:width .25s ease}
    .sf-tl{display:flex;align-items:center;gap:10px;min-width:0}
    .sf-pill{height:28px;padding:0 12px;border-radius:99px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#e2e8f0;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .15s;white-space:nowrap}
    .sf-pill:hover{background:rgba(255,255,255,.15);color:#fff}
    .sf-sq{width:14px;height:14px;border-radius:4px;background:linear-gradient(135deg,#818cf8,#ec4899);box-shadow:0 0 12px rgba(129,140,248,.85);flex:none}
    .sf-title{font-size:13px;font-weight:800;letter-spacing:.04em;color:#fff;white-space:nowrap}
    .sf-sub{font-size:12px;color:#7e87a6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .sf-menu{display:flex;gap:12px;color:#6c7491;font-size:11.5px;margin-left:8px}
    @media (max-width:1180px){.sf-menu{display:none}}

    .sf-tr{display:flex;align-items:center;gap:9px;flex:none}
    .sf-run-st{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#cbd5e1;white-space:nowrap}
    .sf-run-st i{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 10px #34d399;animation:sfBlink .75s infinite}
    .sf-run-st b{color:#4ade80;font-weight:700}
    .sf-run-st em{font-style:normal;color:#94a3b8;font-variant-numeric:tabular-nums}
    @keyframes sfBlink{0%,100%{opacity:1;transform:scale(1.1)}50%{opacity:.35;transform:scale(.85)}}
    .sf-ratio{padding:2px 8px;border-radius:6px;background:rgba(99,102,241,.28);border:1px solid rgba(129,140,248,.45);color:#c7d2fe;font-size:11px;font-weight:700;font-family:ui-monospace,monospace}

    .sf-main{position:relative;z-index:2;flex:1;display:grid;grid-template-rows:minmax(0,1.06fr) minmax(0,.88fr) 44px;gap:8px;padding:8px 12px 10px;min-height:0}
    .sf-upper{display:grid;grid-template-columns:1.06fr 1.24fr .96fr;gap:8px;min-height:0}
    .sf-pane{background:rgba(14,16,28,.93);border:1px solid rgba(148,163,184,.15);border-radius:10px;display:flex;flex-direction:column;min-height:0;overflow:hidden;position:relative;transition:border-color .18s}
    .sf-pane.pulse{border-color:rgba(129,140,248,.55);box-shadow:0 0 22px rgba(99,102,241,.22)}
    .sf-phd{height:28px;padding:0 11px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;justify-content:space-between;font-size:10.5px;letter-spacing:.08em;color:#8c96b5;font-weight:700;background:rgba(255,255,255,.02)}
    .sf-phd em{font-style:normal;color:#64748b;font-weight:500;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}

    .sf-code{flex:1;overflow:hidden;padding:8px 10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;line-height:1.68;display:flex;flex-direction:column;justify-content:flex-end}
    .sf-cl{display:flex;gap:10px;padding:0 5px;border-radius:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#cbd5e1}
    .sf-cl.cur{background:linear-gradient(90deg,rgba(99,102,241,.26),rgba(56,189,248,.08));color:#fff;box-shadow:inset 2px 0 0 #38bdf8}
    .sf-cl .ln{color:#475569;min-width:20px;text-align:right;user-select:none;font-size:10.5px}
    .sf-cm{color:#64748b}.sf-kw{color:#c084fc}.sf-fn{color:#60a5fa}.sf-str{color:#fbbf24}.sf-num{color:#34d399}
    .sf-curb{display:inline-block;width:6px;height:13px;background:#38bdf8;vertical-align:middle;margin-left:2px;animation:sfCur .55s infinite}
    @keyframes sfCur{0%,49%{opacity:1}50%,100%{opacity:0}}
    .sf-cfoot{height:26px;padding:0 11px;border-top:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:6px;font-size:11px;color:#94a3b8}

    .sf-mon{flex:1;position:relative;background:#04050a;display:flex;align-items:center;justify-content:center;overflow:hidden}
    .sf-mon video,.sf-mon img{max-width:100%;max-height:100%;object-fit:contain;display:block;transition:transform .22s cubic-bezier(.22,1,.36,1)}
    .sf-mon.beat video,.sf-mon.beat img{transform:scale(1.035)}
    .sf-mon-lbl{position:absolute;top:9px;left:12px;z-index:5;font-family:ui-monospace,monospace;font-size:11px;color:#e2e8f0;background:rgba(0,0,0,.58);padding:2px 8px;border-radius:4px;border:1px solid rgba(255,255,255,.1)}
    .sf-mon-scan{position:absolute;top:0;bottom:0;width:82px;left:-100px;background:linear-gradient(90deg,transparent,rgba(251,191,36,.08) 30%,rgba(251,191,36,.42) 50%,rgba(251,191,36,.08) 70%,transparent);pointer-events:none;z-index:5}
    .sf-face{position:absolute;width:118px;height:118px;top:30%;left:50%;transform:translate(-50%,-15%);pointer-events:none;z-index:6;transition:all .4s ease}
    .sf-face-tag{position:absolute;top:-22px;left:0;background:#4ade80;color:#052e16;font-size:10px;font-weight:800;padding:1px 7px;border-radius:3px;white-space:nowrap;box-shadow:0 0 12px rgba(74,222,128,.65)}
    .sf-fc{position:absolute;width:14px;height:14px;border-color:#4ade80;border-style:solid}
    .sf-fc.tl{top:0;left:0;border-width:2px 0 0 2px}.sf-fc.tr{top:0;right:0;border-width:2px 2px 0 0}
    .sf-fc.bl{bottom:0;left:0;border-width:0 0 2px 2px}.sf-fc.br{bottom:0;right:0;border-width:0 2px 2px 0}
    .sf-mon-wave{position:absolute;left:14px;bottom:14px;height:30px;width:164px;display:flex;align-items:center;gap:2px;z-index:6;pointer-events:none}
    .sf-mon-wave i{flex:1;background:linear-gradient(180deg,#38bdf8,#4ade80);border-radius:1px;opacity:.92;transition:height .1s}
    .sf-mon-pct{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:6;padding:3px 12px;border-radius:99px;background:rgba(0,0,0,.74);border:1px solid rgba(129,140,248,.45);color:#fff;font-size:11px;font-weight:700;display:none}
    .sf-mon-pct.on{display:inline-block}
    .sf-mfoot{height:30px;padding:0 12px;border-top:1px solid rgba(255,255,255,.06);display:flex;align-items:center;justify-content:space-between;font-family:ui-monospace,monospace;font-size:11px;color:#94a3b8;background:rgba(9,11,20,.92)}
    .sf-tc{color:#38bdf8;font-weight:700}

    .sf-log{flex:1;overflow:hidden;padding:8px 10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:1.65;display:flex;flex-direction:column;justify-content:flex-end;gap:1px}
    .sf-lr{color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .sf-lr .ts{color:#64748b;margin-right:6px}
    .sf-lr.sec{color:#fff;font-weight:700}
    .sf-lr.warn{color:#fbbf24;font-weight:600}
    .sf-lr.ok{color:#4ade80}
    .sf-pbox{padding:8px 11px 9px;border-top:1px solid rgba(255,255,255,.06);background:rgba(10,12,22,.82)}
    .sf-pm{font-size:10px;letter-spacing:.08em;color:#64748b;margin-bottom:5px;font-weight:700}
    .sf-pt{height:4.5px;border-radius:99px;background:rgba(255,255,255,.09);overflow:hidden}
    .sf-pf{height:100%;width:0%;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#818cf8,#ec4899);box-shadow:0 0 12px rgba(56,189,248,.8);transition:width .25s ease}
    .sf-ps{margin-top:6px;font-size:11px;color:#cbd5e1;display:flex;align-items:center;gap:6px}
    .sf-ps i{width:6px;height:6px;border-radius:50%;background:#38bdf8;box-shadow:0 0 8px #38bdf8}

    .sf-tlwrap{background:rgba(13,15,26,.95);border:1px solid rgba(148,163,184,.16);border-radius:10px;display:flex;flex-direction:column;min-height:0;overflow:hidden;position:relative}
    .sf-tlhd{height:28px;padding:0 12px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#8c96b5}
    .sf-tlhd b{color:#e2e8f0;letter-spacing:.08em}
    .sf-tlmeta{display:flex;align-items:center;gap:14px;font-size:11px;color:#94a3b8}
    .sf-tlmeta strong{color:#fff;font-weight:700}
    .sf-ruler{height:18px;padding:0 12px 0 82px;display:flex;justify-content:space-between;align-items:center;font-size:9.5px;font-family:ui-monospace,monospace;color:#64748b;border-bottom:1px solid rgba(255,255,255,.04)}
    .sf-tlgrid{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;padding:4px 12px 6px;position:relative;min-height:0;overflow:hidden}
    .sf-track{display:grid;grid-template-columns:68px 1fr;align-items:center;gap:8px;min-height:0}
    .sf-tlab{font-size:10.5px;font-weight:700;color:#7e87a6;display:flex;align-items:center;gap:5px}
    .sf-tlab i{font-style:normal;color:#94a3b8;font-family:ui-monospace,monospace}
    .sf-clips{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px;align-items:center;height:100%}
    .sf-slot{border-radius:5px;position:relative;overflow:hidden;transition:all .26s ease}
    .sf-slot.v3{height:30px;background:rgba(139,92,246,.08);border:1px solid rgba(139,92,246,.16);color:transparent;font-size:10px;font-weight:700;display:flex;align-items:center;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .sf-slot.v3.lit-purp{background:linear-gradient(135deg,#a78bfa,#c084fc);border-color:#d8b4fe;color:#1e1b4b}
    .sf-slot.v3.lit-pink{background:linear-gradient(135deg,#f472b6,#fb7185);border-color:#fbcfe8;color:#3b0724}
    .sf-slot.v3.empty{opacity:.22}

    .sf-slot.v2{height:30px;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.2);color:rgba(255,255,255,.18);font-size:10px;font-weight:700;display:flex;align-items:center;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .sf-slot.v2.lit{background:linear-gradient(135deg,#f59e0b,#fbbf24);border-color:#fde68a;color:#271500}

    .sf-slot.v1{height:40px;background:#131829;border:1px solid rgba(148,163,184,.18)}
    .sf-slot.v1 img{width:100%;height:100%;object-fit:cover;display:block;opacity:.28;filter:grayscale(.6);transition:all .3s}
    .sf-slot.v1 b{position:absolute;top:0;left:0;right:0;padding:1px 4px;background:rgba(59,130,246,0);color:transparent;font-size:8.5px;font-family:ui-monospace,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:all .25s}
    .sf-slot.v1.loaded img{opacity:.54;filter:grayscale(.15)}
    .sf-slot.v1.lit{border-color:#60a5fa}
    .sf-slot.v1.lit img{opacity:1;filter:none}
    .sf-slot.v1.lit b{background:rgba(59,130,246,.88);color:#fff}

    .sf-slot.a1{height:32px;background:rgba(16,185,129,.09);border:1px solid rgba(16,185,129,.22);display:flex;align-items:center;gap:2px;padding:10px 4px 3px}
    .sf-slot.a1 b{position:absolute;top:1px;left:4px;font-size:8px;font-family:ui-monospace,monospace;color:rgba(16,185,129,.35)}
    .sf-slot.a1 .w{flex:1;background:rgba(110,231,183,.32);border-radius:1px;min-width:1.5px}
    .sf-slot.a1.lit{background:linear-gradient(180deg,#6ee7b7,#34d399);border-color:#a7f3d0}
    .sf-slot.a1.lit b{color:#064e3b;font-weight:700}
    .sf-slot.a1.lit .w{background:#065f46}

    .sf-a2bar{height:24px;border-radius:5px;background:rgba(14,165,233,.08);border:1px solid rgba(56,189,248,.18);position:relative;overflow:hidden;display:flex;align-items:center;gap:2px;padding:0 6px;transition:all .35s}
    .sf-a2bar.lit{background:linear-gradient(90deg,rgba(14,165,233,.36),rgba(99,102,241,.28),rgba(56,189,248,.24));border-color:#38bdf8}
    .sf-a2bar .w{flex:1;background:rgba(125,211,252,.22);border-radius:1px}
    .sf-a2bar.lit .w{background:rgba(125,211,252,.88)}
    .sf-slot.hit{box-shadow:0 0 22px rgba(96,165,250,1),inset 0 0 0 1.5px #fff;transform:scale(1.03)}

    .sf-ph{position:absolute;top:0;bottom:0;left:82px;width:2px;background:#fbbf24;box-shadow:0 0 12px rgba(251,191,36,.95);z-index:7;pointer-events:none}
    .sf-ph::before{content:"";position:absolute;top:-3px;left:-4px;width:10px;height:10px;background:#fbbf24;border-radius:2px}
    .sf-tl-scan{position:absolute;top:0;bottom:0;width:130px;left:-150px;background:linear-gradient(90deg,transparent,rgba(251,191,36,.06) 30%,rgba(251,191,36,.32) 50%,rgba(251,191,36,.06) 70%,transparent);pointer-events:none;z-index:6}

    .sf-steps{display:grid;grid-template-columns:repeat(8,1fr);gap:6px}
    .sf-st{border-radius:8px;background:rgba(15,17,28,.9);border:1px solid rgba(148,163,184,.14);padding:0 10px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#7e87a6;transition:all .25s}
    .sf-st b{font-weight:600;display:flex;align-items:center;gap:6px;white-space:nowrap}
    .sf-st em{font-style:normal;font-family:ui-monospace,monospace;font-size:11px;color:#64748b}
    .sf-st.done{border-color:rgba(74,222,128,.55);background:rgba(16,185,129,.12);color:#e2e8f0}
    .sf-st.done em{color:#4ade80}
    .sf-st.act{border-color:#818cf8;background:linear-gradient(90deg,rgba(79,70,229,.65),rgba(236,72,153,.35));color:#fff;box-shadow:0 0 18px rgba(99,102,241,.45)}
    .sf-st.act em{color:#e0e7ff}

    #sf-fx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999}
  `;

  let styleInjected = false;
  function ensureCss() {
    if (styleInjected) return;
    styleInjected = true;
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const STEP_META = [
    { no: 1, name: '读取素材', dur: '1:00', color: '#60a5fa' },
    { no: 2, name: '读取分镜', dur: '2:00', color: '#38bdf8' },
    { no: 3, name: '转写字幕', dur: '0:45', color: '#fbbf24' },
    { no: 4, name: '排镜头',   dur: '0:30', color: '#a78bfa' },
    { no: 5, name: '预检',     dur: '1:30', color: '#22ffd6' },
    { no: 6, name: '渲染整条', dur: '1:40', color: '#f472b6' },
    { no: 7, name: '配乐',     dur: '0:35', color: '#34d399' },
    { no: 8, name: '验收',     dur: '0:20', color: '#4ade80' },
  ];

  // Dynamic upbeat tech BGM tracks (avoid slow piano for the high-energy montage!)
  const UPBEAT_BGMS = ['b01', 'b02', 'b04', 'b05', 'b65'];

  function waveHtml(seed, n) {
    let h = '';
    for (let i = 0; i < n; i++) {
      const pct = 20 + ((i * 41 + seed * 23) % 76);
      h += `<i class="w" style="height:${pct}%"></i>`;
    }
    return h;
  }

  // Crisp futuristic WebAudio micro-SFX (step chime, comet ping, beat kick)
  let sfxCtx = null;
  function playSfx(type, muted) {
    if (muted) return;
    try {
      sfxCtx = sfxCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = sfxCtx.currentTime;
      if (type === 'step') {
        [520, 780].forEach((freq, i) => {
          const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(freq, t + i * 0.06);
          g.gain.setValueAtTime(0.001, t + i * 0.06);
          g.gain.linearRampToValueAtTime(0.065, t + i * 0.06 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.06 + 0.18);
          o.connect(g).connect(sfxCtx.destination);
          o.start(t + i * 0.06); o.stop(t + i * 0.06 + 0.2);
        });
      } else if (type === 'land') {
        const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(880 + Math.random() * 240, t);
        g.gain.setValueAtTime(0.025, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        o.connect(g).connect(sfxCtx.destination);
        o.start(t); o.stop(t + 0.08);
      } else if (type === 'done') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(freq, t + i * 0.07);
          g.gain.setValueAtTime(0.07, t + i * 0.07);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.07 + 0.35);
          o.connect(g).connect(sfxCtx.destination);
          o.start(t + i * 0.07); o.stop(t + i * 0.07 + 0.38);
        });
      }
    } catch (e) {}
  }

  let active = null;

  function closeSciFi(callOnDone) {
    if (!active) return;
    const cb = active.onComplete;
    active.alive = false;
    cancelAnimationFrame(active.raf);
    clearInterval(active.tickT);
    if (active.bgmFade) clearInterval(active.bgmFade);
    if (active.bgmAudio) {
      const a = active.bgmAudio;
      const ft = setInterval(() => {
        if (a.volume > 0.04) a.volume = Math.max(0, a.volume - 0.05);
        else { clearInterval(ft); a.pause(); a.src = ''; }
      }, 30);
    }
    active.root.classList.add('out');
    const r = active.root, c = active.canvas;
    active = null;
    setTimeout(() => { r.remove(); c.remove(); }, 250);
    if (callOnDone && typeof cb === 'function') cb();
  }

  function openSciFi(opts) {
    ensureCss();
    closeSciFi(false);

    const projectName = (opts && opts.projectName) || '75 | ChatGPT提问公式';
    const styleName = (opts && opts.styleName) || '怼脸大字';
    const orient = (opts && opts.orient) || 'v';
    const openName = (opts && opts.openName) || '风格自带开头';
    const endName = (opts && opts.endName) || '风格自带收尾';
    const bgmName = (opts && opts.bgmName) || 'BGM 01 · Technology';
    // Always pick an energetic upbeat track if current BGM is slow piano!
    const rawBgm = (opts && opts.bgmId) || 'b01';
    const bgmId = /^b(01|02|04|05|16|30|65)$/.test(rawBgm) ? rawBgm : UPBEAT_BGMS[0];
    const isReal = !!(opts && opts.isReal);

    const rawClips = (opts && opts.clips && opts.clips.length) ? opts.clips : [
      { name: 'y01.mp4', poster: '/huanying/cover75.jpg', text: '报告 AI工具越来越' },
      { name: 'y02.mp4', poster: '/huanying/cover85.jpg', text: '不少人用ChatGPT' },
      { name: 'y03.mp4', poster: '/huanying/cover78.jpg', text: '有人只拿来聊天' },
      { name: 'y04.mp4', poster: '/huanying/cover80.jpg', text: '原本可以提高效率' },
      { name: 'y05.mp4', poster: '/huanying/cover81.jpg', text: '最后只得到普通结果' },
      { name: 'y06.mp4', poster: '/huanying/cover84.jpg', text: '这是一次提问升级' },
      { name: 'y07.mp4', poster: '/huanying/cover82.jpg', text: '从具体问法入手' },
      { name: 'y08.mp4', poster: '/huanying/cover79.jpg', text: 'ChatGPT好不好用' },
      { name: 'y09.mp4', poster: '/huanying/cover77.jpg', text: '更在于问题怎么描述' },
      { name: 'y10.mp4', poster: '/huanying/cover83.jpg', text: '比如只让它写文案' },
      { name: 'y11.mp4', poster: '/huanying/cover75.jpg', text: '细节和边界都没交代' },
      { name: 'y12.mp4', poster: '/huanying/cover85.jpg', text: '可以把需求分成七项' },
    ];
    const clips = Array.from({ length: 12 }, (_, i) => rawClips[i % rawClips.length]);
    const monitorVideo = (opts && opts.monitorVideo) || '';
    const monitorPoster = (opts && opts.monitorPoster) || clips[0].poster;
    const resStr = orient === 'v' ? '1080 × 1920' : '1920 × 1080';
    const ratioStr = orient === 'v' ? '9:16' : '16:9';
    const v3Labels = [openName, '转场', '', '', '信息卡', '', '转场', '信息卡', '', '转场', '', endName];

    const root = document.createElement('div');
    root.id = 'hb-scifi';
    root.innerHTML = `
      <div class="sf-top" id="sf-top">
        <div class="sf-tl">
          <button type="button" class="sf-pill" id="sf-back">‹ 返回</button>
          <span class="sf-sq"></span>
          <span class="sf-title">LUME 光剪 · AUTO CUT</span>
          <span class="sf-sub">/ ${projectName}</span>
          <div class="sf-menu"><span>File</span><span>Edit</span><span>Sequence</span><span>View</span></div>
        </div>
        <div class="sf-tr">
          <span class="sf-run-st"><i></i><b id="sf-run-lbl">自动剪辑中</b><span id="sf-run-step">1 / 8 读取素材</span><em id="sf-rem">剩余 0:32</em></span>
          <span class="sf-ratio">${ratioStr}</span>
          <button type="button" class="sf-pill" id="sf-mute" title="开关高燃科技 BGM">🔊</button>
          <button type="button" class="sf-pill" id="sf-fs">⛶ 退出全屏</button>
          <button type="button" class="sf-pill" id="sf-skip" style="background:rgba(99,102,241,.32);border-color:rgba(129,140,248,.55)">直接看成片</button>
        </div>
      </div>

      <div class="sf-main">
        <div class="sf-upper">
          <section class="sf-pane" id="sf-code-pane">
            <div class="sf-phd"><span>EDIT SCRIPT</span><em>auto_edit.py</em></div>
            <div class="sf-code" id="sf-code"></div>
            <div class="sf-cfoot">▸ <span id="sf-cact">正在执行 读取素材…</span></div>
          </section>

          <section class="sf-pane" id="sf-mon-pane">
            <div class="sf-phd"><span>PROGRAM MONITOR</span><em>${resStr} / 30 FPS</em></div>
            <div class="sf-mon" id="sf-mon">
              <span class="sf-mon-lbl" id="sf-mon-lbl">V1 · ${clips[0].name}</span>
              <div class="sf-mon-scan" id="sf-mon-scan"></div>
              <div class="sf-face" id="sf-face">
                <span class="sf-face-tag">人脸 · 主讲</span>
                <i class="sf-fc tl"></i><i class="sf-fc tr"></i><i class="sf-fc bl"></i><i class="sf-fc br"></i>
              </div>
              ${monitorVideo
                ? `<video id="sf-vid" src="${monitorVideo}" poster="${monitorPoster}" autoplay muted loop playsinline></video>`
                : `<img id="sf-img" src="${monitorPoster}" alt="">`}
              <div class="sf-mon-wave" id="sf-mwav">${Array.from({ length: 26 }, () => `<i style="height:25%"></i>`).join('')}</div>
              <span class="sf-mon-pct" id="sf-mon-pct">渲染整条 0%</span>
            </div>
            <div class="sf-mfoot">
              <span class="sf-tc" id="sf-tc">00:00:00:00</span>
              <span>⏮ ▶ ⏭</span>
              <span>${resStr} · 30 fps · 16 Mbps</span>
            </div>
          </section>

          <section class="sf-pane" id="sf-log-pane">
            <div class="sf-phd"><span>EXECUTION LOG</span><em id="sf-lcnt">0 lines</em></div>
            <div class="sf-log" id="sf-log"></div>
            <div class="sf-pbox">
              <div class="sf-pm">PROCESSING</div>
              <div class="sf-pt"><div class="sf-pf" id="sf-pf"></div></div>
              <div class="sf-ps"><i></i><span>同步节目监看</span></div>
            </div>
          </section>
        </div>

        <section class="sf-tlwrap" id="sf-tlwrap">
          <div class="sf-tlhd">
            <b>TIMELINE</b>
            <div class="sf-tlmeta">
              <span>Main sequence · AUTO EDIT</span>
              <span>镜头 <strong id="sf-cnt-v">0</strong>/12 · 字幕 <strong id="sf-cnt-t">0</strong> 句 · 特效 <strong id="sf-cnt-e">0</strong> 处</span>
            </div>
          </div>
          <div class="sf-ruler"><span>00:07</span><span>00:15</span><span>00:22</span><span>00:30</span><span>00:37</span><span>00:45</span><span>00:53</span></div>
          <div class="sf-tlgrid" id="sf-tlgrid">
            <div class="sf-track">
              <div class="sf-tlab"><i>V3</i>特效</div>
              <div class="sf-clips">${v3Labels.map((lb, i) => `<div class="sf-slot v3 ${lb ? '' : 'empty'}" data-tr="v3" data-idx="${i}">${lb}</div>`).join('')}</div>
            </div>
            <div class="sf-track">
              <div class="sf-tlab"><i>V2</i>字幕</div>
              <div class="sf-clips">${clips.map((c, i) => `<div class="sf-slot v2" data-tr="v2" data-idx="${i}">${(c.text || '').slice(0, 10)}</div>`).join('')}</div>
            </div>
            <div class="sf-track">
              <div class="sf-tlab"><i>V1</i>视频</div>
              <div class="sf-clips">${clips.map((c, i) => `<div class="sf-slot v1" data-tr="v1" data-idx="${i}"><img src="${c.poster}" alt=""><b>${c.name}</b></div>`).join('')}</div>
            </div>
            <div class="sf-track">
              <div class="sf-tlab"><i>A1</i>对白</div>
              <div class="sf-clips">${Array.from({ length: 12 }, (_, i) => `<div class="sf-slot a1" data-tr="a1" data-idx="${i}"><b>audio_${String(i + 1).padStart(2, '0')}</b>${waveHtml(i + 1, 9)}</div>`).join('')}</div>
            </div>
            <div class="sf-track">
              <div class="sf-tlab"><i>A2</i>配乐</div>
              <div class="sf-a2bar" id="sf-a2bar" data-tr="a2" data-idx="0">${waveHtml(19, 96)}</div>
            </div>
            <div class="sf-ph" id="sf-ph"></div>
            <div class="sf-tl-scan" id="sf-tl-scan"></div>
          </div>
        </section>

        <div class="sf-steps" id="sf-steps">
          ${STEP_META.map(s => `<div class="sf-st" data-st="${s.no}"><b><span>${s.no}</span>${s.name}</b><em></em></div>`).join('')}
        </div>
      </div>
    `;

    const canvas = document.createElement('canvas');
    canvas.id = 'sf-fx';
    document.body.appendChild(root);
    document.body.appendChild(canvas);
    requestAnimationFrame(() => root.classList.add('on'));

    root.querySelector('#sf-fs').addEventListener('click', () => {
      const emb = root.classList.toggle('embedded');
      root.querySelector('#sf-fs').textContent = emb ? '⛶ 全屏' : '⛶ 退出全屏';
      if (emb) {
        const host = document.getElementById('sv') || document.querySelector('.main');
        if (host && host.parentElement) host.parentElement.insertBefore(root, host);
      } else {
        document.body.appendChild(root);
      }
    });
    root.querySelector('#sf-back').addEventListener('click', () => closeSciFi(false));
    root.querySelector('#sf-skip').addEventListener('click', () => closeSciFi(true));

    // High-energy upbeat tech BGM playback (starts at 10s where the beat drops!)
    const bgmAudio = new Audio(`/huanying/bgm/${bgmId}.mp3`);
    bgmAudio.loop = true;
    bgmAudio.volume = 0;
    bgmAudio.currentTime = 8;
    let bgmMuted = false;
    let bgmFade = null;
    bgmAudio.play().then(() => {
      bgmFade = setInterval(() => {
        if (!state.alive || bgmMuted) return;
        if (bgmAudio.volume < 0.44) bgmAudio.volume = Math.min(0.45, bgmAudio.volume + 0.035);
        else clearInterval(bgmFade);
      }, 70);
    }).catch(() => {});

    const muteBtn = root.querySelector('#sf-mute');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        bgmMuted = !bgmMuted;
        bgmAudio.muted = bgmMuted;
        muteBtn.textContent = bgmMuted ? '🔇' : '🔊';
      });
    }

    const ctx = canvas.getContext('2d');
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const CODE_BANK = [
      [
        `<span class="sf-cm"># 选题: ${projectName}</span>`,
        `<span class="sf-cm"># 风格: ${styleName} · ${orient === 'v' ? '竖屏' : '横屏'}</span>`,
        `<span class="sf-kw">from</span> phantom <span class="sf-kw">import</span> Editor, Timeline`,
        `raw = <span class="sf-fn">load_media</span>(<span class="sf-str">'raw.mp4'</span>) <span class="sf-cm"># 口播原片</span>`,
        `shots.<span class="sf-fn">load</span>(rows=<span class="sf-str">'01–12'</span>); vision.<span class="sf-fn">load</span>(<span class="sf-str">'YuNet'</span>)`,
      ],
      [
        `board = feishu.<span class="sf-fn">table</span>(<span class="sf-str">'${projectName}'</span>)`,
        `board.<span class="sf-fn">match</span>(rows=<span class="sf-str">'01–04'</span>, <span class="sf-str">'${clips[0].text}'</span>)`,
        `board.<span class="sf-fn">match</span>(rows=<span class="sf-str">'05–08'</span>, <span class="sf-str">'${clips[4].text}'</span>)`,
        `board.<span class="sf-fn">match</span>(rows=<span class="sf-str">'09–12'</span>, <span class="sf-str">'${clips[8].text}'</span>)`,
        `board.<span class="sf-fn">upgrade_hd</span>(blurry=<span class="sf-num">1</span>) <span class="sf-cm"># 已换高清</span>`,
      ],
      [
        `subs = <span class="sf-fn">whisper</span>(raw, model=<span class="sf-str">'small'</span>, vad=<span class="sf-kw">True</span>)`,
        `raw.<span class="sf-fn">trim_silence</span>(threshold=<span class="sf-num">-32</span>) <span class="sf-cm"># 气口 23 处</span>`,
        `<span class="sf-fn">add_caption</span>(<span class="sf-str">'${clips[0].text}'</span>, style=<span class="sf-str">'pop'</span>)`,
        `<span class="sf-fn">add_caption</span>(<span class="sf-str">'${clips[6].text}'</span>, style=<span class="sf-str">'pop'</span>)`,
        `<span class="sf-kw">assert</span> subs.<span class="sf-fn">match</span>(script) == <span class="sf-num">1.0</span>`,
      ],
      [
        `seq = <span class="sf-fn">Timeline</span>(fps=<span class="sf-num">30</span>, size=<span class="sf-str">'${resStr.replace(/ × /g, 'x')}'</span>)`,
        `<span class="sf-fn">insert_video</span>(y01..y04, beat_sync=<span class="sf-kw">True</span>)`,
        `<span class="sf-fn">add_effect</span>(<span class="sf-str">'转场'</span>, style=<span class="sf-str">'whip_zoom'</span>)`,
        `<span class="sf-fn">insert_video</span>(y05..y08, beat_sync=<span class="sf-kw">True</span>)`,
        `<span class="sf-fn">insert_video</span>(y09..y12, transition=<span class="sf-str">'flash'</span>)`,
      ],
      [
        `qa = <span class="sf-fn">precheck</span>(seq)`,
        `qa.<span class="sf-fn">check</span>(<span class="sf-str">'转场'</span>, <span class="sf-str">'字幕出框'</span>, <span class="sf-str">'首帧闪白'</span>)`,
        `<span class="sf-fn">fix_end_card</span>() <span class="sf-cm"># 结尾关注卡已补上</span>`,
        `<span class="sf-fn">duck</span>(bgm, gain=<span class="sf-num">-11</span>) <span class="sf-cm"># 配乐已压低</span>`,
        `<span class="sf-kw">assert</span> faces.strangers == <span class="sf-num">0</span>`,
      ],
      [
        `<span class="sf-fn">apply_open</span>(<span class="sf-str">'${openName}'</span>)`,
        `<span class="sf-fn">apply_end</span>(<span class="sf-str">'${endName}'</span>)`,
        `<span class="sf-fn">render</span>(seq, size=<span class="sf-str">'${resStr.replace(/ × /g, 'x')}'</span>, crf=<span class="sf-num">16</span>)`,
        `<span class="sf-fn">render.segment</span>(<span class="sf-str">'01–12'</span>, bitrate=<span class="sf-str">'16M'</span>)`,
        `<span class="sf-fn">export</span>(variants=<span class="sf-num">3</span>) <span class="sf-cm"># 1080p 高清压制</span>`,
      ],
      [
        `bgm = library.<span class="sf-fn">pick</span>(<span class="sf-str">'${bgmName}'</span>)`,
        `bgm.<span class="sf-fn">align_beats</span>(bpm=<span class="sf-num">118</span>)`,
        `bgm.<span class="sf-fn">duck</span>(voice, gain=<span class="sf-num">-11</span>, fade=<span class="sf-num">3.0</span>)`,
        `audio.<span class="sf-fn">normalize</span>(target=<span class="sf-num">-14.0</span>)`,
        `audio.<span class="sf-fn">mux</span>(seq)`,
      ],
      [
        `<span class="sf-fn">verify</span>(res=<span class="sf-str">'${resStr.replace(/ × /g, 'x')}'</span>)`,
        `<span class="sf-fn">verify</span>(lufs=<span class="sf-num">-14.1</span>, true_peak=<span class="sf-num">-1.5</span>)`,
        `<span class="sf-fn">verify</span>(black_frames=<span class="sf-num">0</span>, flash_frames=<span class="sf-num">0</span>)`,
        `<span class="sf-fn">verify</span>(subtitle_sync=<span class="sf-num">1.0</span>)`,
        `<span class="sf-fn">deliver_final</span>() <span class="sf-cm"># 验收全部通过 ✓</span>`,
      ],
    ];

    const state = {
      alive: true,
      root,
      canvas,
      bgmAudio,
      bgmFade,
      raf: 0,
      tickT: 0,
      t0: performance.now(),
      curStep: 1,
      subTick: 0,
      codeLines: [],
      logCount: 0,
      realPct: null,
      doneTriggered: false,
      onComplete: opts && opts.onComplete,
      beams: [],
      ripples: [],
      sparks: [],
      cntV: 0,
      cntT: 0,
      cntE: 0,
    };
    active = state;

    function pushCode(html) {
      state.codeLines.push(html);
      const box = root.querySelector('#sf-code');
      if (!box) return;
      const view = state.codeLines.slice(-15);
      const startNo = state.codeLines.length - view.length + 1;
      box.innerHTML = view.map((l, i) => {
        const isLast = i === view.length - 1;
        return `<div class="sf-cl ${isLast ? 'cur' : ''}"><span class="ln">${startNo + i}</span><span>${l}${isLast ? '<i class="sf-curb"></i>' : ''}</span></div>`;
      }).join('');
    }

    function pushLog(msg, cls) {
      const box = root.querySelector('#sf-log');
      if (!box) return;
      state.logCount++;
      root.querySelector('#sf-lcnt').textContent = `${state.logCount} lines`;
      const d = new Date();
      const ts = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
      const row = document.createElement('div');
      row.className = 'sf-lr' + (cls ? ' ' + cls : '');
      row.innerHTML = `<span class="ts">[${ts}]</span>${msg}`;
      box.appendChild(row);
      while (box.children.length > 14) box.firstElementChild.remove();
    }

    function beatPulse() {
      const mon = root.querySelector('#sf-mon');
      const mp = root.querySelector('#sf-mon-pane');
      if (mon) { mon.classList.add('beat'); setTimeout(() => mon.classList.remove('beat'), 190); }
      if (mp) { mp.classList.add('pulse'); setTimeout(() => mp.classList.remove('pulse'), 220); }
    }

    function setActiveStepUI(stepNo) {
      state.curStep = stepNo;
      const sm = STEP_META[stepNo - 1];
      root.querySelector('#sf-run-step').textContent = `${stepNo} / 8 ${sm.name}`;
      root.querySelector('#sf-cact').textContent = `正在执行 ${sm.name}…`;
      playSfx('step', bgmMuted);
      root.querySelectorAll('#sf-steps .sf-st').forEach(el => {
        const n = +el.dataset.st;
        el.classList.toggle('done', n < stepNo);
        el.classList.toggle('act', n === stepNo);
        const em = el.querySelector('em');
        if (n < stepNo) em.textContent = STEP_META[n - 1].dur;
        else if (n === stepNo) em.textContent = '0:01';
        else em.textContent = '';
      });
    }

    function fireComet(fromWhere, track, idx, label, color, onLand) {
      let srcEl = root.querySelector('#sf-code .sf-cl.cur') || root.querySelector('#sf-code-pane');
      if (fromWhere === 'log') srcEl = root.querySelector('#sf-log .sf-lr:last-child') || root.querySelector('#sf-log-pane');
      if (fromWhere === 'mon') srcEl = root.querySelector('#sf-mon');
      const dstEl = track === 'a2'
        ? root.querySelector('#sf-a2bar')
        : root.querySelector(`.sf-slot[data-tr="${track}"][data-idx="${idx}"]`);
      if (!srcEl || !dstEl) return;

      const sr = srcEl.getBoundingClientRect();
      const dr = dstEl.getBoundingClientRect();
      const x0 = fromWhere === 'log' ? sr.left + sr.width * 0.25 : sr.left + sr.width * 0.54;
      const y0 = fromWhere === 'mon' ? sr.bottom - 14 : sr.top + sr.height * 0.5;
      const x1 = track === 'a2' ? dr.left + dr.width * ((idx + 0.5) / 12) : dr.left + dr.width * 0.5;
      const y1 = dr.top + dr.height * 0.5;

      state.beams.push({
        x0, y0, x1, y1,
        cx1: x0 + (x1 - x0) * 0.24 + (fromWhere === 'log' ? -70 : 65),
        cy1: y0 + (y1 - y0) * 0.68,
        t0: performance.now(),
        dur: 620 + Math.random() * 240,
        color,
        label,
        dstEl,
        onLand,
        landed: false,
      });
    }

    // 8 steps × 5 beats × 800ms = ~32 seconds of high-energy dynamic editing!
    const BEATS_PER_STEP = 5;
    const BEAT_MS = 800;
    const TOTAL_BEATS = 8 * BEATS_PER_STEP;

    pushLog(`载入剪辑表 ${projectName}`, 'sec');
    setActiveStepUI(1);

    state.tickT = setInterval(() => {
      if (!state.alive || state.doneTriggered) return;
      const beat = state.subTick++;
      const stepIdx = Math.min(7, Math.floor(beat / BEATS_PER_STEP));
      const inStep = beat % BEATS_PER_STEP;
      const stepNo = stepIdx + 1;

      if (inStep === 0) {
        setActiveStepUI(stepNo);
        pushLog(`— 第 ${stepNo} 步 · ${STEP_META[stepIdx].name} —`, 'sec');
      }

      beatPulse();
      const codePool = CODE_BANK[stepIdx] || [];
      if (codePool[inStep]) pushCode(codePool[inStep]);

      // Dynamic beat-synced clip actions across all 8 steps
      if (stepNo === 1) {
        const start = Math.min(9, inStep * 2);
        for (let k = 0; k < 3 && start + k < 12; k++) {
          const i = start + k;
          fireComet('code', 'v1', i, k === 0 ? 'load' : clips[i].name, '#60a5fa', el => el.classList.add('loaded'));
        }
        pushLog(`下载分镜素材 ${String(start + 1).padStart(2, '0')}–${String(Math.min(12, start + 3)).padStart(2, '0')}`);
      } else if (stepNo === 2) {
        const i = (inStep * 2) % 12;
        root.querySelector('#sf-mon-lbl').textContent = `V1 · ${clips[i].name}`;
        fireComet('mon', 'v1', i, clips[i].name, '#38bdf8');
        fireComet('code', 'v1', (i + 1) % 12, clips[(i + 1) % 12].name, '#60a5fa');
        if (inStep === 4) pushLog('1 段素材太糊，已换成高清版', 'warn');
        else pushLog(`分镜 ${String(i + 1).padStart(2, '0')}–${String(Math.min(12, i + 2)).padStart(2, '0')} 对上画面`);
      } else if (stepNo === 3) {
        const start = Math.min(9, inStep * 2);
        for (let k = 0; k < 3 && start + k < 12; k++) {
          const i = start + k;
          fireComet('code', 'a1', i, k === 0 ? 'trim_silence' : 'cut x23', '#4ade80', el => el.classList.add('lit'));
          fireComet('code', 'v2', i, 'add_caption', '#fbbf24', el => {
            if (!el.classList.contains('lit')) {
              el.classList.add('lit');
              state.cntT = Math.min(12, state.cntT + 1);
              root.querySelector('#sf-cnt-t').textContent = state.cntT;
            }
          });
        }
        pushLog(inStep === 0 ? '自动剪掉气口 23 处' : `字幕 ${String(start + 1).padStart(2, '0')}–${String(Math.min(12, start + 3)).padStart(2, '0')}: ${clips[start].text}`);
      } else if (stepNo === 4) {
        const start = Math.min(9, inStep * 2);
        for (let k = 0; k < 3 && start + k < 12; k++) {
          const i = start + k;
          fireComet('code', 'v1', i, 'insert_video', '#60a5fa', el => {
            if (!el.classList.contains('lit')) {
              el.classList.add('lit');
              state.cntV = Math.min(12, state.cntV + 1);
              root.querySelector('#sf-cnt-v').textContent = state.cntV;
            }
          });
        }
        const fxSlots = [1, 4, 6, 7, 9];
        const fxIdx = fxSlots[inStep];
        if (fxIdx !== undefined) {
          fireComet('code', 'v3', fxIdx, v3Labels[fxIdx] || '转场', '#c084fc', el => {
            if (!el.classList.contains('lit-purp')) { el.classList.add('lit-purp'); state.cntE++; root.querySelector('#sf-cnt-e').textContent = state.cntE; }
          });
        }
        pushLog(`V1 ← 镜头 ${String(start + 1).padStart(2, '0')}–${String(Math.min(12, start + 3)).padStart(2, '0')}`);
      } else if (stepNo === 5) {
        fireComet('log', 'v3', [1, 4, 6, 7, 9][inStep], ['QA 1/5', 'QA 2/5', 'fix_card', 'duck -11', 'faces 0'][inStep], '#22ffd6');
        const msgs = [
          ['转场、字幕长度、首帧 都没问题', ''],
          ['结尾关注卡没出现，已自动补上', 'warn'],
          ['配乐偏大，已压低 -11 dB', 'warn'],
          ['动态人脸追踪居中 96%', 'ok'],
          ['素材里没有陌生人脸 (faces=0)', 'ok'],
        ];
        pushLog(msgs[inStep][0], msgs[inStep][1]);
      } else if (stepNo === 6) {
        root.querySelector('#sf-mon-lbl').textContent = `PROGRAM · ${styleName}`;
        const mp = root.querySelector('#sf-mon-pct');
        mp.classList.add('on');
        mp.textContent = `渲染整条 ${Math.min(100, (inStep + 1) * 20)}%`;
        if (inStep === 0) fireComet('code', 'v3', 0, 'apply_open', '#f472b6', el => { el.classList.add('lit-pink'); state.cntE++; root.querySelector('#sf-cnt-e').textContent = state.cntE; });
        else if (inStep === 1) fireComet('log', 'v3', 11, 'apply_end', '#f472b6', el => { el.classList.add('lit-pink'); state.cntE++; root.querySelector('#sf-cnt-e').textContent = state.cntE; });
        else fireComet('log', 'v1', Math.min(11, inStep * 2 + 2), 'segment', '#fb923c');
        pushLog(inStep === 0 ? `叠开头: ${openName} / 叠结尾: ${endName}` : `高清 16Mbps 渲染段落 ${inStep * 2 + 1}–${Math.min(12, inStep * 2 + 3)}`);
      } else if (stepNo === 7) {
        root.querySelector('#sf-mon-pct').classList.remove('on');
        fireComet('log', 'a2', inStep * 2 + 1, ['bgm_load', 'beat_118', 'duck -11dB', '-14 LUFS', 'mux ✓'][inStep], '#34d399', el => el.classList.add('lit'));
        pushLog(inStep === 0 ? `高燃配乐已轨入 ${bgmName}` : '按节拍压低配乐 -11 dB，人声清晰突出');
      } else if (stepNo === 8) {
        fireComet('log', 'v1', Math.min(11, inStep * 2 + 3), 'QA ✓', '#4ade80');
        const qa = ['分辨率 ' + resStr + ' ✓', '响度 -14.1 LUFS ✓', '黑帧 / 闪白 0 处 ✓', '字幕逐字复核 100% ✓', '全部验收通过，正在切入成片 ✓'];
        pushLog(qa[inStep], 'ok');
      }

      const pct = state.realPct !== null ? state.realPct : Math.min(100, Math.round(((beat + 1) / TOTAL_BEATS) * 100));
      root.querySelector('#sf-pf').style.width = pct + '%';
      root.querySelector('#sf-top').style.setProperty('--sf-p', pct + '%');
      const remSec = Math.max(0, Math.round((TOTAL_BEATS - beat - 1) * (BEAT_MS / 1000)));
      root.querySelector('#sf-rem').textContent = `剩余 0:${String(remSec).padStart(2, '0')}`;

      if (!isReal && beat + 1 >= TOTAL_BEATS) {
        state.doneTriggered = true;
        playSfx('done', bgmMuted);
        root.querySelector('#sf-run-lbl').textContent = '出片完成 ✓';
        root.querySelectorAll('#sf-steps .sf-st').forEach((el, idx) => {
          el.classList.remove('act');
          el.classList.add('done');
          el.querySelector('em').textContent = STEP_META[idx].dur;
        });
        setTimeout(() => closeSciFi(true), 1100);
      }
    }, BEAT_MS);

    function frame(now) {
      if (!state.alive) return;
      state.raf = requestAnimationFrame(frame);
      const elapsed = (now - state.t0) / 1000;

      const secs = elapsed % 60;
      const tcStr = `00:00:${String(Math.floor(secs)).padStart(2, '0')}:${String(Math.floor((secs % 1) * 30)).padStart(2, '0')}`;
      const tcEl = root.querySelector('#sf-tc');
      if (tcEl) tcEl.textContent = tcStr;

      const tlGrid = root.querySelector('#sf-tlgrid');
      const ph = root.querySelector('#sf-ph');
      if (tlGrid && ph) {
        const w = tlGrid.clientWidth - 94;
        const ratio = Math.min(1, state.subTick / TOTAL_BEATS);
        ph.style.left = (82 + ratio * Math.max(100, w)).toFixed(1) + 'px';
      }

      // Dynamic golden laser scan sweep across Monitor + Timeline
      const scanP = (elapsed % 2.8) / 2.8;
      const mon = root.querySelector('#sf-mon');
      const mScan = root.querySelector('#sf-mon-scan');
      if (mon && mScan) mScan.style.left = (-90 + scanP * (mon.clientWidth + 180)).toFixed(1) + 'px';
      const tlScan = root.querySelector('#sf-tl-scan');
      if (tlGrid && tlScan) tlScan.style.left = (-140 + scanP * (tlGrid.clientWidth + 280)).toFixed(1) + 'px';

      // High-energy audio waveform bars dancing to ~118 BPM
      const mw = root.querySelector('#sf-mwav');
      if (mw) {
        const bars = mw.children;
        const beatAmp = 0.65 + 0.35 * Math.abs(Math.sin(elapsed * 6.2));
        for (let i = 0; i < bars.length; i++) {
          const h = (14 + Math.abs(Math.sin(elapsed * 9.5 + i * 0.48)) * 84) * beatAmp;
          bars[i].style.height = Math.min(100, h).toFixed(0) + '%';
        }
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      state.beams = state.beams.filter(b => {
        const p = (now - b.t0) / b.dur;
        if (p >= 1) {
          if (!b.landed) {
            b.landed = true;
            if (typeof b.onLand === 'function') b.onLand(b.dstEl);
            b.dstEl.classList.add('hit');
            setTimeout(() => b.dstEl && b.dstEl.classList.remove('hit'), 300);
            playSfx('land', bgmMuted);
            state.ripples.push({ x: b.x1, y: b.y1, r: 4, life: 1, color: b.color });
            for (let k = 0; k < 6; k++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 1.4 + Math.random() * 3.2;
              state.sparks.push({ x: b.x1, y: b.y1, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color: b.color });
            }
          }
          return false;
        }
        const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const inv = 1 - e;
        const px = inv * inv * b.x0 + 2 * inv * e * b.cx1 + e * e * b.x1;
        const py = inv * inv * b.y0 + 2 * inv * e * b.cy1 + e * e * b.y1;

        ctx.save();
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 16;
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.92;
        ctx.beginPath();
        ctx.moveTo(b.x0, b.y0);
        ctx.quadraticCurveTo(b.cx1, b.cy1, px, py);
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.96;
        ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const tw = ctx.measureText(b.label).width + 16;
        const th = 20;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(px - tw / 2, py - th / 2 - 12, tw, th, 6);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#070911';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, px, py - 11.5);
        ctx.restore();
        return true;
      });

      state.ripples = state.ripples.filter(rp => {
        rp.r += 1.5;
        rp.life -= 0.042;
        if (rp.life <= 0) return false;
        ctx.save();
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = 1.7;
        ctx.globalAlpha = rp.life;
        ctx.shadowColor = rp.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        return true;
      });

      state.sparks = state.sparks.filter(sp => {
        sp.x += sp.vx; sp.y += sp.vy; sp.life -= 0.05;
        if (sp.life <= 0) return false;
        ctx.save();
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 2.3 * sp.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });
    }
    state.raf = requestAnimationFrame(frame);

    return {
      updateProgress(pct, stepName, logMsg) {
        if (!state.alive) return;
        state.realPct = pct;
        if (logMsg) pushLog(logMsg);
      },
      markDone(outputName) {
        if (!state.alive || state.doneTriggered) return;
        state.doneTriggered = true;
        playSfx('done', bgmMuted);
        state.realPct = 100;
        root.querySelector('#sf-pf').style.width = '100%';
        root.querySelector('#sf-top').style.setProperty('--sf-p', '100%');
        root.querySelector('#sf-run-lbl').textContent = '出片完成 ✓';
        pushLog(`1080p 成片已生成：${outputName || projectName}`, 'ok');
        setTimeout(() => closeSciFi(true), 1100);
      },
      close: () => closeSciFi(false),
    };
  }

  window.SciFiStage = { open: openSciFi, close: () => closeSciFi(false) };
})();
