// Version: 20260317
var Fe = null;
const xt = () => {
  let e = {};
  e.router = "getHealthStream";
  let t = i.getWebSocket();
  t.readyState === WebSocket.OPEN ? i.sendMsg(JSON.stringify(e)) : t.addEventListener("open", function(n) {
    i.sendMsg(JSON.stringify(e));
  });
}, Ct = (e) => {
  Fe = e;
}, Lt = (e) => {
  Fe(e);
}, Et = (e) => Fe, I = {
  sendHealthStream: xt,
  setHealthFun: Ct,
  getHealthFun: Lt,
  getHealthCallbakfun: Et
}, b = (e) => e !== null && typeof e < "u", S = (e) => {
  let t = "";
  return e.indexOf("//") > -1 ? e.indexOf(".ourdvsss.com") > -1 ? t = e.split("/")[0] + "//" + e.split("/")[3] : t = e.split("/")[0] + "//" + e.split("/")[2] : t = e.split("/")[0], t = t.split("?")[0], t;
}, Nt = (e) => {
  var t;
  return t = e.split(".m3u8")[0], t;
}, Qe = (e, t) => {
  t.time = (/* @__PURE__ */ new Date()).getTime();
  let n = JSON.stringify(t);
  localStorage.setItem(e, n);
}, Dt = (e) => e.replace("https://", "").replace("http://", ""), _ = () => {
  const e = navigator.userAgent, t = [
    [/android/i, "Android Device"],
    [/(iPad|iPhone|iPod)/, "iOS Device"],
    [/Win/, "Windows Device"],
    [/Mac/, "MacOS Device"]
  ];
  for (let [n, o] of t)
    if (n.test(e) && !(o === "iOS Device" && window.MSStream))
      return o;
  return "Unknown Device";
}, y = () => {
  const e = navigator.userAgent, t = [
    // 正常瀏覽器
    [/Edg/i, "Edge"],
    [/Chrome/i, "Chrome"],
    [/Firefox/i, "Firefox"],
    [/Safari/i, "Safari"],
    [/MSIE/i, "IE"],
    // 內建瀏覽器
    [/FBAN/i, "Facebook"],
    [/instagram/i, "Instagram"],
    [/Zalo/i, "Zalo"],
    [/MicroMessenger/i, "WeChat"],
    [/WeChat/i, "WeChat"],
    // 其他瀏覽器
    [/StApp/i, "StApp"],
    [/KUAPP/i, "KUAPP"]
  ];
  for (let [n, o] of t)
    if (n.test(e))
      return o;
  return e;
}, et = "wss://web.analysiscloud.info/m1uudG5uIU/?project=", $t = "https://web.analysiscloud.info/ccu/m1uudG5uIU/config", Ot = "https://web.analysiscloud.info/ccu/m1uudG5uIU/upsert", jt = "https://web.analysiscloud.info/ccu/m1uudG5uIU/get";
var Ie = null, Ne = {}, ve = null;
const tt = (e) => {
  Ie = e, rt(window.location.hostname, "x", navigator.appVersion, "", ""), nt();
}, Mt = () => fetch($t).then((e) => e.json()).then((e) => {
  tt(e);
}).catch((e) => console.error(e)), nt = () => {
  if (ot(), Ie.streamTest_enable != 1) {
    console.log("streamTest is disabled");
    return;
  }
  ve = setInterval(() => {
    try {
      let e = Ne;
      if (e.uid)
        fetch(Ot, {
          method: "POST",
          body: JSON.stringify(e)
        }).catch((t) => console.error(t));
      else
        return;
    } catch {
    }
  }, Ie.streamTest_interval * 6e4);
}, ot = () => {
  b(ve) && (clearInterval(ve), ve = null);
}, rt = (e, t, n, o, r) => {
  let s = {};
  s = {}, s.projectName = i.getProject(), s.serverId = e, s.uid = t, s.device = n, s.streamName = o, s.cdnName = r, s.updateTime = (/* @__PURE__ */ new Date()).getTime(), Ne = s;
}, Jt = () => Ne, Ht = () => {
  let e = {};
  e.updateTime = (/* @__PURE__ */ new Date()).getTime(), Ne = e;
}, x = {
  ccu_config: Ie,
  getInfo: Jt,
  setConfig: tt,
  restart: Mt,
  start: nt,
  stop: ot,
  upsert: rt,
  remove: Ht
};
var m = {}, h = {}, ne = null;
const Bt = (e) => (st(), h.enable = e.apiTest_enable, h.timeout = e.apiTest_timeout, !h.enable || h.enable != 1 || !h.timeout ? (console.log("apiTest is disabled"), !1) : (ne = setInterval(() => {
  at();
}, h.timeout), !0)), Wt = () => {
  h.enable = 0, m = {}, st();
}, st = () => {
  b(ne) && (clearInterval(ne), ne = null);
}, Ft = (e, t, n, o) => {
  if (h.enable && h.enable != 1 || I.getHealthCallbakfun() != null)
    return;
  let r = e == null ? void 0 : e.split("?")[0];
  m[r] || (m[r] = it(r));
  let s = m[r];
  t = Number(t), s.server = o, s.maxSpeed = s.maxSpeed > t ? s.maxSpeed : t, s.minSpeed = s.minSpeed < t ? s.minSpeed : t, s.avgSpeed = (s.avgSpeed * s.urlCount + t) / ++s.urlCount, s.totalSize += Number(n);
}, Ut = (e, t) => {
  if (h.enable && h.enable != 1 || I.getHealthCallbakfun() != null)
    return;
  let n = e.split("?")[0];
  m[n] || (m[n] = it(n));
  let o = m[n];
  o.server = "cache", o.cacheCount++;
}, zt = (e, t, n) => {
  if (h.enable && h.enable != 1 || I.getHealthCallbakfun() != null)
    return;
  let o = e.split("?")[0];
  m[o] || (m[o] = lt(o));
  let r = m[o];
  if (r.server = n, t != null) {
    let s = (t == null ? void 0 : t.status) + "@@@" + ((t == null ? void 0 : t.name) == null ? "" : t.name) + "@@@" + t.statusText;
    r.failMessage.add(s);
  }
  r.failCount++;
}, Rt = (e, t, n) => {
  if (h.enable && h.enable != 1 || I.getHealthCallbakfun() != null)
    return;
  let o = e.split("?")[0];
  m[o] || (m[o] = lt(o));
  let r = m[o];
  if (r.server = n, t != null) {
    let s = "5xx@@@" + t.name + "@@@" + t.statusText;
    r.failMessage.add(s);
  }
}, at = () => {
  let e = m;
  if (m = {}, I.getHealthCallbakfun() != null)
    return;
  let t = {}, n = Object.keys(e).map((r) => e[r]);
  n.forEach((r) => {
    r.failMessage != null && (r.failMessage = Array.from(r.failMessage));
  }), t.router = "apiTestInfo", t.data = {};
  for (var o = 0; o < n.length; o += 10)
    t.data.info = n.slice(o, o + 10), i.sendMsg(JSON.stringify(t));
}, it = (e) => {
  let t = {}, n = x.getInfo();
  return t.uid = n.uid ? n.uid : "", t.server = n.serverId ? n.serverId : "", t.domain = window.location.hostname, t.apiUrl = e, t.xfIp = "", t.urlCount = 0, t.cacheCount = 0, t.failCount = 0, t.maxSpeed = 0, t.minSpeed = 1 / 0, t.avgSpeed = 0, t.totalSize = 0, t.failMessage = /* @__PURE__ */ new Set(), t.device = _(), t.browser = y(), t;
}, lt = (e) => {
  let t = {}, n = x.getInfo();
  return t.uid = n.uid ? n.uid : "", t.server = n.serverId ? n.serverId : "", t.domain = window.location.hostname, t.apiUrl = e, t.xfIp = "", t.urlCount = 0, t.cacheCount = 0, t.failCount = 0, t.maxSpeed = 0, t.minSpeed = 1 / 0, t.avgSpeed = 0, t.totalSize = 0, t.failMessage = /* @__PURE__ */ new Set(), t.device = _(), t.browser = y(), t;
}, Pt = (e, t, n) => {
  let o = {};
  o.router = "apiTestInfo", o.data = {};
  let r = {}, s = x.getInfo();
  r.server = s.serverId ? s.serverId : "", r.domain = window.location.hostname, r.apiUrl = window.location.hostname + "/" + e, r.xfIp = e, r.urlCount = 1, r.cacheCount = 0, r.failCount = 0, r.maxSpeed = t, r.minSpeed = t, r.avgSpeed = t, r.totalSize = n || 0, r.device = _(), r.browser = y(), o.data.info = [r], i.sendMsg(JSON.stringify(o));
};
function At() {
  return m;
}
const d = {
  api_map: m,
  api_config: h,
  api_taskId: ne,
  getApiTestInfo: At,
  setJBLConfig: Bt,
  stop: Wt,
  record: Ft,
  recordCache: Ut,
  recordfail: zt,
  recordbest: Rt,
  sendData: at,
  sendWebSiteLog: Pt
};
var z = {}, w = {}, oe = null;
const Gt = (e) => (dt(), w.enable = e.apiTest_enable, w.timeout = e.apiTest_timeout, !w.enable || w.enable != 1 || !w.timeout ? (console.log("apiTest is disabled"), !1) : (oe = setInterval(() => {
  ct();
}, w.timeout), !0)), qt = () => {
  w.enable = 0, z = {}, dt();
}, dt = () => {
  b(oe) && (clearInterval(oe), oe = null);
}, Kt = (e) => {
  w.enable && w.enable != 1 || I.getHealthCallbakfun() == null;
}, Zt = (e) => {
  w.enable && w.enable != 1 || I.getHealthCallbakfun() == null && (z[e.id] ? z[e.id].count++ : z[e.id] = Xt(e));
}, ct = () => {
  let e = z;
  if (z = {}, I.getHealthCallbakfun() != null)
    return;
  let t = {}, n = Object.keys(e).map((r) => e[r]);
  t.router = "jsTestInfo", t.data = {};
  for (var o = 0; o < n.length; o += 10)
    t.data.info = n.slice(o, o + 10), i.sendMsg(JSON.stringify(t));
}, Xt = (e) => {
  let t = { ...e }, n = x.getInfo();
  return t.uid = n.uid ? n.uid : "", t.server = n.serverId ? n.serverId : "", t.domain = window.location.hostname, t.device = _(), t.browser = y(), t.count = 1, t;
};
function Vt() {
  return map;
}
const je = {
  window_info: z,
  config: w,
  taskId: oe,
  getWindowInfo: Vt,
  setJBLConfig: Gt,
  stop: qt,
  record: Kt,
  recordfail: Zt,
  sendData: ct
};
var L = {}, re = {}, A = !0, ce = !0, T = {}, E = null, V = 0, ue = "", H = "";
const De = () => {
  L.router = "hlsTestInfo", L.data = {}, L.data.info = [];
}, ut = () => {
  re.router = "hlsTsInfo", re.data = {}, re.data.info = [];
}, Yt = (e) => {
  let t = document.createElement("video");
  if (t.muted = !0, !Hls.isSupported())
    return console.log("Your Browser does not support MediaSourceExtension / MP4 mediasource"), !1;
  let n = 0, o = 0, r = !1, s = new Hls();
  return s.loadSource(e), s.autoLevelCapping = 0, s.attachMedia(t), s.on(Hls.Events.MEDIA_ATTACHED, (a, c) => {
    t.play();
  }), s.on(Hls.Events.FRAG_BUFFERED, function(a, c) {
    try {
      n += c.stats.loading.end - c.stats.loading.start, o++;
    } catch (u) {
      console.error(u);
    }
  }), s.on(Hls.Events.ERROR, (a, c) => {
    r = !0;
  }), new Promise((a) => {
    setTimeout(() => {
      let c = Number(n / o).toFixed(2), u = {
        url: e,
        error_status: r,
        ms: c
      };
      s.destroy(), a(u);
    }, 6e3);
  });
}, Qt = (e, t) => {
  e == null || e == null || (E != null && clearInterval(E), T.timeout != null && (E = setInterval(() => {
    A = !0, ce = !0;
  }, T.timeout)), ue != t && (ue = t, H = ""), A = !0, ce = !0, e.on("hlsFragLoading", gt), e.on("hlsLevelUpdated", mt), e.on("hlsError", ft), e.on("hlsFragBuffered", pt));
}, ft = (e, t) => {
  if (!A)
    return;
  A = !1;
  let n = {};
  n.domain = H == "" ? S(t.context.url) : H, n.channelName = ue, n.msTime = 0.1, n.speed = 0, n.size = 0, n.urlCount = 1, n.totalSize = V.toFixed(3), n.device = _(), n.browser = y(), De(), L.data.info.push(n), $e(JSON.stringify(L));
}, gt = (e, t) => {
  let n = S(t.frag.url);
  n != H && H != "" && ht(H), H = n;
}, mt = (e, t) => {
  let n = t.details.fragments[t.details.fragments.length - 1], o = n.baseurl, r = Nt(o), s = n.relurl.split("?")[0], a = {
    m3u8url: r,
    relurl: s
  };
  ce && (ce = !1, ut(), re.data.info.push(a), vt(JSON.stringify(re)));
}, pt = (e, t) => {
  V += t.stats.total / 1024;
  try {
    let n;
    t.stats.tbuffered ? n = t.stats.tbuffered - t.stats.trequest : n = t.stats.loading.end - t.stats.loading.start;
    let o = Math.round(8 * t.stats.total / n), r = t.frag.duration * 1e3 / n, s = (o / 1e3).toFixed(2), a = {};
    if (a.domain = S(t.frag.url), a.channelName = ue, a.speed = s, a.size = (t.stats.total / 1024).toFixed(3), a.totalSize = V.toFixed(3), a.msTime = r.toFixed(3), a.urlCount = 0, a.device = _(), a.browser = y(), !A)
      return;
    A = !1, De(), L.data.info.push(a), $e(JSON.stringify(L));
  } catch (n) {
    console.log(n);
  }
}, ht = (e) => {
  let t = {};
  t.domain = e, t.channelName = ue, t.msTime = 0.1, t.speed = 0, t.size = 0, t.urlCount = 1, t.totalSize = V.toFixed(3), De(), L.data.info.push(t), $e(JSON.stringify(L));
}, $e = (e) => {
  if (!T.enable || T.enable != 1) {
    console.log("hlsTest is disabled"), V = 0;
    return;
  }
  i.sendMsg(e) && (V = 0);
}, vt = (e) => {
  if (!T.enable || T.enable != 1) {
    console.log("hlsTs is disabled");
    return;
  }
  i.sendMsg(e);
}, en = (e) => {
  T.enable = e.hlsTest_enable, T.timeout = e.hlsTest_timeout, E != null && clearInterval(E), T.timeout != null && (E = setInterval(() => {
    A = !0, ce = !0;
  }, T.timeout));
}, tn = () => {
  T.enable = 0, b(E) && (clearInterval(E), E = null);
}, ke = {
  init: De,
  ts_init: ut,
  createHls: Yt,
  testSpeedToHlsjs: Qt,
  listenError: ft,
  listenUrl: gt,
  listenM3U8: mt,
  speedTest: pt,
  sendPunishment: ht,
  sendData: $e,
  sendTsData: vt,
  setJBLConfig: en,
  stop: tn
};
var M = {}, O = {}, fe = "", J = {}, xe = !1, R = null, be = 0, nn = 0, se = 0, ae = 0, B = 0, Ue = 0, K = "";
const ze = () => {
  M.router = "flvTestInfo", M.data = {}, M.data.info = [], se = 0, ae = 0;
}, on = (e, t) => {
  e == null || e == null || (R != null && clearInterval(R), J.timeout != null && (R = setInterval(() => {
    xe = !0;
  }, J.timeout)), fe != t && (fe = t, K = ""), ze(), B = 0, O = e, O.on("statistics_info", wt));
}, bt = (e) => {
  let t = S(e.url);
  t != K && K != "" && St(K), K = t;
}, wt = (e) => {
  bt(e);
  let t = 0;
  if (O.buffered.length > 0) {
    let o = 0;
    O.buffered.end(0) >= be && (o = O.buffered.end(0) - be), o != 0 && (se += o, ae++), be = O.buffered.end(0);
  }
  let n = O._transmuxer._controller._ioctl._currentRange.to / 1024;
  if (Ue = n - B, se != 0 && ae != 0 && (t = se / ae), !J.enable || J.enable != 1) {
    console.log("flvTest is disabled");
    return;
  }
  if (xe && !(e.speed == null || e.speed == 0))
    try {
      let o = (e.speed / 1024 * 8).toFixed(1), r = {};
      r.domain = S(e.url), r.speed = o, B == 0 ? r.totalSize = n : r.totalSize = n - B, B = n, r.msTime = t.toFixed(3), r.channelName = fe, r.device = _(), r.browser = y(), xe = !1, ze(), M.data.info.push(r), Re(JSON.stringify(M));
    } catch (o) {
      console.log(o);
    }
}, St = (e) => {
  let t = {};
  t.domain = e, t.channelName = fe, t.msTime = 0.1, t.speed = 0, t.size = 0, t.urlCount = 1, t.totalSize = Ue.toFixed(3), t.device = _(), t.browser = y(), ze(), B = 0, M.data.info.push(t), Re(JSON.stringify(M));
}, Re = (e) => {
  i.sendMsg(e);
}, rn = (e) => {
  J.enable = e.hlsTest_enable, J.timeout = e.hlsTest_timeout;
}, sn = () => {
  J.enable = 0, b(R) && (clearInterval(R), R = null);
}, Me = {
  flvSpeedInfo: M,
  flvPlayer: O,
  channelName: fe,
  config: J,
  flag: xe,
  taskId: R,
  oldBuffer: be,
  oldDroppedFrames: nn,
  totalDuration: se,
  count: ae,
  totalSize: B,
  change_size: Ue,
  uUrl: K,
  testSpeedToFlvjs: on,
  listenUrl: bt,
  speedTest: wt,
  sendPunishment: St,
  sendData: Re,
  setJBLConfig: rn,
  stop: sn
};
var C = {}, l = {}, Y = "", k = {}, Ce = !1, P = null, we = 0, N = {
  url: "",
  channelName: "",
  buffered: 0,
  oldBuffer: 0,
  newBuffer: 0
}, Ke = 0, an = 0, Le = 0, Pe = 0, j = 0;
let Se = 0;
var ge = 0, W = "";
const me = () => {
  C.router = "flvTestInfo", C.data = {}, C.data.info = [], Le = 0, Pe = 0;
}, ln = (e, t, n) => {
  e == null || e == null || (P != null && clearInterval(P), k.timeout != null && (P = setInterval(() => {
    Ce = !0;
  }, k.timeout)), Y != t && (Y = t, W = ""), me(), N = {
    url: "",
    channelName: t,
    buffered: 0,
    oldBuffer: 0,
    newBuffer: 0
  }, ge = j, j = 0, Se = 0, Ke = performance.now(), l = e, l.on("Exception", (o) => {
    N.buffered = -1, Ee(W);
  }), l.on("error", (o) => {
    N.buffered = -1, Ee(W);
  }), l.on("loading_complete", () => {
    const r = performance.now() - Ke;
    let s = l._mediaDataSource ? l._mediaDataSource : l._player_engine._media_data_source, a = S(s.url);
    a = Dt(a), d.sendWebSiteLog("s_" + a, r, 0);
  }), l.on("metadata_arrived", (o) => {
    performance.now();
  }), l.on("media_info", (o) => {
    let r = l._transmuxer ? l._transmuxer : l.player && l.player._transmuxer ? l.player._transmuxer : l._player_engine && l._player_engine._transmuxer ? l._player_engine._transmuxer : null;
    r && r.on("media_segment", (a, c) => {
      const u = c.data.byteLength, v = u - Se;
      Se = u, v > 0 && (j += v);
    });
    let s = l._decompressor ? l._decompressor : l.player && l.player._decompressor ? l.player._decompressor : l._player_engine && l._player_engine._decompressor ? l._player_engine._decompressor : null;
    s != null && s.on("media_segment", (a, c) => {
      let u = c.transfer.reduce((v, D) => v + D.byteLength, 0);
      j += u;
    });
  }), l.on("statistics_info", cn));
}, dn = (e) => {
  let t = S(e.url);
  N.url = t, t != W && W != "" && Ee(W), W = t;
}, cn = (e) => {
  if (dn(e), l.buffered.length > 0) {
    let t = 0;
    l.buffered.end(0) >= we && (t = l.buffered.end(0) - we), Le += t, Pe++, N.buffered = l.buffered.end(0) - l.currentTime, N.newBuffer = t, N.oldBuffer = l.buffered.end(0), we = l.buffered.end(0);
  }
  if (!k.enable || k.enable != 1) {
    me(), j = 0, ge = 0, console.log("mpegTest is disabled");
    return;
  }
  if (Ce && !(e.speed == null || e.speed == 0))
    try {
      let t = j / (k.timeout / 1e3), n = Le / (k.timeout / 1e3), o = {};
      o.domain = S(e.url), o.speed = t, o.totalSize = (j / 1024).toFixed(3), j = 0, Se = 0, o.msTime = n.toFixed(3), o.channelName = Y, o.device = _(), o.browser = y(), o.version = "", Ce = !1, me(), C.data.info.push(o), Oe(JSON.stringify(C));
    } catch (t) {
      console.log(t);
    }
}, un = () => N, Ee = (e, t, n) => {
  let o = {};
  o.domain = S(e), o.channelName = Y, o.msTime = 0.1, o.speed = 0, o.size = 0, o.urlCount = 1, o.errCode = t || 0, o.device = _(), o.browser = y(), o.totalSize = (ge / 1024).toFixed(3), o.loaderTime = 0, o.version = n || "", me(), ge = 0, C.data.info.push(o), Oe(JSON.stringify(C));
}, fn = (e, t) => {
  let n = {
    domain: S(e),
    channelName: Y,
    msTime: 0.1,
    speed: 0,
    size: 0,
    urlCount: 1,
    device: _(),
    browser: y(),
    loaderTime: 0,
    ...t
  };
  me(), ge = 0, C.data.info.push(n), Oe(JSON.stringify(C));
}, Oe = (e) => {
  i.sendMsg(e);
}, gn = (e, t, n) => {
  console.info("flag: ", n), console.info("Url: ", e.url), console.info("SeepData: ", t);
}, mn = (e) => {
  k.enable = e.hlsTest_enable, k.timeout = e.hlsTest_timeout;
}, pn = () => {
  k.enable = 0, b(P) && (clearInterval(P), P = null);
}, Q = {
  mpegSpeedInfo: C,
  mpegPlayer: l,
  channelName: Y,
  config: k,
  flag: Ce,
  taskId: P,
  oldBuffer: we,
  bufferInfo: N,
  oldDroppedFrames: an,
  totalDuration: Le,
  count: Pe,
  testSpeedToMpegjs: ln,
  getBuffer: un,
  sendPunishment: Ee,
  sendData: Oe,
  sendCodeData: fn,
  showLog: gn,
  setJBLConfig: mn,
  stop: pn
};
var F = null, Z = 0, Ae = {};
const hn = (e) => {
  Ae = e, Z = 0;
};
function vn() {
  b(F) && (clearInterval(F), F = null);
  let e = {};
  e.router = "heartbeat", e.data = {
    key: i.getJblClientId().key
  };
  let t = JSON.stringify(e);
  i.getWebSocket().send(t), F = setInterval(() => {
    try {
      if (Z += 1, i.getWebSocket() === null) {
        Z = 0, i.createWebSocket(i.getProject(), i.getChannel(), i.getSubproject());
        return;
      }
      if (Z >= 3) {
        Z = 0, b(i.getWebSocket()) && i.getWebSocket().close(), i.setWebSocket(null);
        return;
      }
      b(i.getWebSocket()) && i.getWebSocket().readyState === WebSocket.OPEN && (e.router = "heartbeat", e.data = {
        key: i.getJblClientId().key
      }, t = JSON.stringify(e), i.getWebSocket().send(t));
    } catch {
    }
  }, Ae.heartbeat_timeout);
}
function bn() {
  b(F) && (clearInterval(F), F = null);
}
function wn(e) {
  Z = e;
}
const he = {
  config: Ae,
  setCount: wn,
  setConfig: hn,
  start: vn,
  close: bn
};
var _t = "", ie = {};
const Sn = (e) => {
  _t = e, yt();
}, _n = (e) => {
  e.monitor_check != null && e.monitor_check !== "" && (ie.monitor_check = e.monitor_check), ie.xhr_test_timeout = isNaN(Number(e.xhr_test_timeout)) ? 1e3 : e.xhr_test_timeout;
}, yt = () => {
  const e = new XMLHttpRequest();
  let t = _t + "?t=" + (/* @__PURE__ */ new Date()).getTime();
  e.open("GET", t, !0), e.timeout = ie.xhr_test_timeout, e.jbl_base_test = !1;
  const n = {
    timeout: ie.xhr_test_timeout
  };
  for (const o in n.headers)
    n.headers.hasOwnProperty(o) && e.setRequestHeader(o, n.headers[o]);
  e.onreadystatechange = function() {
    let o = {};
    if (e.readyState === 4) {
      e.getResponseHeader("Content-Type");
      const r = e.responseText;
      o.cacheControl = this.getResponseHeader("Cache-Control") || o;
      const s = ie.monitor_check;
      if (s && !r.includes(s)) {
        let a = {
          url: t,
          name: "Response mismatch",
          statusText: r
        };
        d.recordbest(t, a, "");
      }
    }
  }, e.send();
}, Ze = {
  setConfig: _n,
  receive: Sn,
  run: yt
};
var q = {
  result: {}
}, U = [];
const _e = async (e, t, n) => {
  let o = {};
  o.type = e, o.group = t, o.lines = n;
  let r = {};
  r.router = "getGroupResult", r.data = o;
  let s = i.getWebSocket();
  s != null && (s.readyState === WebSocket.OPEN ? (i.sendMsg(JSON.stringify(r)), U.filter((c) => c.type == e && c.group == t).length == 0 && U.push(o)) : s.addEventListener("open", function(a) {
    i.sendMsg(JSON.stringify(r)), U.filter((u) => u.type == e && u.group == t).length == 0 && U.push(o);
  }));
}, yn = async () => {
  if (!Array.isArray(U)) {
    console.warn("[resetGroupDataLine] not array:", U);
    return;
  }
  if (typeof _e != "function") {
    console.error("[resetGroupDataLine] setGroupInfo is not a function:", _e);
    return;
  }
  for (const e of U.filter(Boolean)) {
    const t = e == null ? void 0 : e.type, n = e == null ? void 0 : e.group, o = Array.isArray(e == null ? void 0 : e.lines) ? e.lines : [];
    if (t == null || n == null) {
      console.warn("[resetGroupDataLine] invalid item:", e);
      continue;
    }
    await _e(t, n, o);
  }
}, Tn = async (e, t, n) => {
  let o = i.getProject(), r = {};
  r.project = o, r.type = t, r.group = n;
  let s = localStorage.getItem("jbl_group_best_line"), a = JSON.parse(s);
  if (a != null && (/* @__PURE__ */ new Date()).getTime() - a.time < 6e4)
    return q.result = a.result, q;
  let c = new URL(jt), u = {};
  try {
    let v = 800, D = new AbortController(), f = D.signal;
    const p = setTimeout(() => D.abort(), v);
    Object.keys(r).forEach((pe) => c.searchParams.append(pe, r[pe]));
    let ee = c.href, G = await fetch(ee, { signal: f });
    clearTimeout(p);
    let $ = await G.json();
    u[$.name] = $.value, Qe("jbl_group_best_line", q), q.result[t + "_" + n] = $.value == null ? "" : $.value;
  } catch {
    q.result[t + "_" + n] = "";
  }
}, X = {
  groupResultObj: q,
  setGroupInfo: _e,
  resetGroupDataLine: yn,
  getGroupData: Tn
};
var g = null, Je = "", Ge = "", Tt = "", Xe = !1, qe = {}, He = {
  key: ""
};
const In = (e) => {
  Tt = e.socketUrl, e.webSocket;
}, kn = () => He, xn = () => g, Cn = (e) => {
  g = e;
}, Ln = () => Je, En = () => Ge, Nn = () => qe, It = (e) => {
  let t = {};
  t.router = "getHlsConfigSetting", t.data = { ...e };
  const n = Intl.DateTimeFormat().resolvedOptions().timeZone, o = navigator.language || navigator.userLanguage;
  typeof e == "object" && e !== null ? t.data = { ...e } : t.data = {}, t.data.domain = window.location.hostname, t.data.zone = n, t.data.lang = o, Be(JSON.stringify(t));
  let r = {};
  r.router = "getResourceUrl", r.data = {}, r.data.chname = Ge, Be(JSON.stringify(r));
}, Dn = async (e, t, n) => {
  Je = e, Ge = t;
  let o = Tt + Je;
  if (b(g))
    return console.log("jbl connection exists, do nothing"), null;
  if ("WebSocket" in window)
    g = new WebSocket(o);
  else
    return console.log("jbl webSocket is not supported"), null;
  return g.onerror = () => (console.warn("jbl webSocket error"), b(g) && g.close(), null), g.onopen = () => (console.log("jbl webSocket connected"), It(n), X.resetGroupDataLine(), null), g.onmessage = (r) => {
    he.setCount(0);
    var s = JSON.parse(r.data);
    switch (s.router) {
      case "heartbeat":
        He = {
          time: (/* @__PURE__ */ new Date()).getTime(),
          key: s.data
        };
        break;
      case "getResourceUrl":
        qe.result = s.data;
        break;
      case "getDomainSetting":
        Ze.receive(s.data);
        break;
      case "getHealthStream":
        I.getHealthFun(s.data), d.stop();
        break;
      case "getGroupResult":
        X.groupResultObj.result[s.data.name] = s.data.value, Qe("jbl_group_best_line", X.groupResultObj);
        break;
      case "getHlsConfigSetting":
        let a = s.data;
        d.setJBLConfig(a), je.setJBLConfig(a), x.setConfig(a), he.setConfig(a), he.start(), Ze.setConfig(a), ke.setJBLConfig(a), Me.setJBLConfig(a), Q.setJBLConfig(a);
        break;
    }
  }, g.onclose = () => (d.stop(), ke.stop(), Me.stop(), Q.stop(), console.log("jbl webSocket closed"), b(g) && g.close(), He = null, g = null, Xe || x.restart(), null), window.onbeforeunload = () => {
    try {
      Xe = !0, x.stop(), he.close(), g.close();
    } catch {
    }
  }, g;
}, Be = (e) => b(g) ? (g.send(e), !0) : (console.log("webSocket doesn't exist, do nothing"), !1), i = {
  resourceUrlObj: qe,
  getJblClientId: kn,
  getResourceUrlObj: Nn,
  getWebSocket: xn,
  setWebSocket: Cn,
  getProject: Ln,
  getChannel: En,
  getConfigData: It,
  sendMsg: Be,
  createWebSocket: Dn,
  setSocketConfig: In
};
var le = {}, ye = null;
const $n = () => {
  le.router = "userInfo", le.data = {};
}, On = (e) => {
  let t = { ...e };
  const n = Intl.DateTimeFormat().resolvedOptions().timeZone, o = navigator.language || navigator.userLanguage;
  typeof e == "object" && e !== null ? t = { ...e } : t = {}, t.domain = window.location.hostname, t.zone = n, t.lang = o, $n();
  let r = i.getWebSocket();
  le.data = t, r && r.readyState === 1 ? i.sendMsg(JSON.stringify(le)) : ye = JSON.stringify(le), jn();
}, jn = () => {
  let e = i.getWebSocket();
  e && e.addEventListener("open", () => {
    ye && (i.sendMsg(ye), ye = null);
  });
}, Mn = {
  sendData: On,
  stop
};
var de = {}, Te = null;
const Jn = () => {
  de.router = "cdnInfo", de.data = {
    info: []
  };
}, Hn = (e) => S(e), Bn = (e, t, n, o) => {
  let r = {}, s = x.getInfo();
  r.uid = s.uid ? s.uid : "", r.server = s.serverId ? s.serverId : "", r.domain = window.location.hostname, r.xfIp = "", r.device = _(), r.browser = y();
  let a = Number(n);
  return isNaN(a) && (a = 0), r.cdn = e, r.url = Hn(t), r.ms = a, r.totalSize = o || 0, r;
}, Wn = () => {
  let e = i.getWebSocket();
  e && e.addEventListener("open", () => {
    Te && (i.sendMsg(Te), Te = null);
  });
}, Fn = (e, t, n, o) => {
  let r = Bn(e, t, n, o);
  Jn();
  let s = i.getWebSocket();
  de.data = r, s && s.readyState === 1 ? i.sendMsg(JSON.stringify(de)) : Te = JSON.stringify(de), Wn();
};
function Un() {
  return map;
}
const zn = {
  sendCdnMs: Fn,
  getCdnTestInfo: Un
};
function Rn() {
  var e = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function() {
    e.apply(this, arguments);
    let t = (/* @__PURE__ */ new Date()).getTime(), n = arguments[1];
    this.addEventListener("progress", function(s) {
      this.prvdownloaded = s.loaded;
    }), this.addEventListener("load", function() {
      let s = "";
      if (this.jbl_base_test && (s = this.getResponseHeader("Server")), this.status >= 200 && this.status < 300) {
        let a = (/* @__PURE__ */ new Date()).getTime() - t;
        this.prvdownloaded == null ? this.prvdownloaded = 0 : this.prvdownloaded, d.record(n, a, this.prvdownloaded, s);
      } else if (this.status >= 400 && this.status < 500) {
        let a = {
          status: this.status,
          statusText: this.statusText
        };
        d.recordfail(n, a, "");
      } else if (this.status >= 500) {
        let a = {
          status: this.status,
          statusText: this.statusText
        };
        d.recordfail(n, a, "");
      }
    });
    const o = function() {
      let s = {
        name: "Network Error",
        status: "5xx",
        statusText: "Network Error"
      };
      d.recordfail(n, s, "");
    }, r = function() {
      let s = {
        name: "Timeout",
        status: "0",
        statusText: "Timeout"
      };
      d.recordfail(n, s, "");
    };
    this.addEventListener("error", o), this.addEventListener("timeout", r);
  };
}
function Pn(e, t) {
  e.fetch = function() {
    let n = (/* @__PURE__ */ new Date()).getTime(), o = arguments[0].url == null ? arguments[0] : arguments[0].url, r = arguments[1] == null ? {} : arguments[1], s = t.apply(this, arguments), a = o == null ? void 0 : o.split("?")[0], c = a == null ? void 0 : a.split("/"), u = c == null ? void 0 : c.pop();
    return r.signal && u && u.indexOf(".flv") != -1 ? s : new Promise((v, D) => {
      s.then((f) => {
        if (f.ok) {
          let p = f.clone(), ee = p.headers.get("Server") == null ? "" : p.headers.get("Server"), G = p.headers.get("Content-Length");
          p.arrayBuffer().then(($) => {
            let pe = (/* @__PURE__ */ new Date()).getTime() - n;
            if (f.status == 200) {
              let kt = G ? parseInt(G) : $.byteLength;
              d.record(o, pe, kt, ee);
            }
          });
        } else {
          let p = f.headers.get("Server");
          d.recordfail(o, f, p);
        }
        return v(f);
      }).catch((f) => {
        if (f.response) {
          let p = {};
          f.response.headers.forEach((G, $) => {
            p[$] = G;
          });
          let ee = {
            name: f.name,
            status: f.response.status,
            statusText: f.response.statusText
          };
          d.recordfail(o, ee, p.Server);
        } else {
          let p = {
            name: f.name,
            status: "5xx",
            statusText: f.message || "Failed to fetch"
          };
          d.recordfail(o, p, "");
        }
        return D(f);
      });
    });
  };
}
function An(e) {
  if (!e || typeof e.addEventListener != "function") return;
  const t = e.url;
  e.prvdownloaded = 0, e.prvuploaded = 0, e.addEventListener("open", (n) => {
    let o = (n == null ? void 0 : n.timeStamp) == null ? 0 : n.timeStamp;
    d.record(t, o, 0, extra);
  }), e.addEventListener("error", (n) => {
    d.recordfail(t, { name: "WebSocket Error", status: "WS", statusText: "WebSocket Error" }, "");
  });
}
function Gn() {
  window.addEventListener("load", () => {
    var e = performance.getEntriesByType("resource");
    e.forEach(function(t) {
      let n = t.responseStatus;
      if (n >= 200 && n <= 299)
        t.transferSize === 0 && t.encodedBodySize === 0 && t.decodedBodySize === 0 ? d.recordCache(t.name, "") : d.record(t.name, t.duration.toFixed(4), t.transferSize, "");
      else if (n >= 400 && n <= 599) {
        let o = {
          name: "window load Error",
          status: n,
          statusText: "window load Error"
        };
        d.recordfail(t.name, o);
      } else
        t.transferSize === 0 && t.encodedBodySize === 0 && t.decodedBodySize === 0 ? d.recordCache(t.name, "") : d.record(t.name, t.duration.toFixed(4), t.transferSize, "");
    });
  });
}
function qn() {
  window.addEventListener("error", (e) => {
    let t = {
      id: e.filename + ":" + e.lineno + ":" + e.colno + ":window_error",
      message: e.message,
      filename: e.filename,
      lineno: e.lineno,
      colno: e.colno,
      stack: e.error ? e.error.stack : "window Error",
      type: "window_error"
    };
    je.recordfail(t);
  }), window.addEventListener("message", function(e) {
    if (e.data && e.data.type === "jbl_iframe_error") {
      let t = e.data, n = {
        id: t.error.filename + ":" + t.error.lineno + ":" + t.error.colno + ":iframe_error",
        message: t.error.message,
        filename: t.error.filename,
        lineno: t.error.lineno,
        colno: t.error.colno,
        stack: t.error ? t.error.stack : "window Error",
        type: "iframe_error"
      };
      je.recordfail(n);
    }
  });
}
function Kn() {
  const e = window.open;
  window.open = function(t, n, o) {
    console.log("window.open called with URL:", t);
    const r = e.apply(this, arguments);
    let s = (/* @__PURE__ */ new Date()).getTime();
    if (r)
      r.onload = function() {
        var c = (/* @__PURE__ */ new Date()).getTime() - s;
        d.record(t, c.toFixed(4), 0);
      }, r.onerror = function() {
        console.error("Error loading new window:", t);
        let a = {
          name: "New window Error",
          status: "5xx",
          statusText: "New window Error"
        };
        d.recordfail(t, a, "");
      };
    else {
      console.error("Failed to open new window:", t);
      let a = {
        name: "New window Error",
        status: "5xx",
        statusText: "Failed to open new window"
      };
      d.recordfail(t, a, "");
    }
    return r;
  };
}
function Zn() {
  window.addEventListener("beforeunload", () => {
    d.sendData();
  });
}
function Ve(e) {
  e.startTime = (/* @__PURE__ */ new Date()).getTime(), e.count = 0, e.addEventListener("load", function() {
    var t = (/* @__PURE__ */ new Date()).getTime(), n = t - e.startTime;
    e.count == 0 && d.record(e.src, n, 0, ""), e.count++;
  }), e.addEventListener("error", function() {
    let t = {
      name: "iframe Error",
      status: "5xx",
      statusText: "iframe Error"
    };
    d.recordfail(e.src, t, "");
  });
}
function Ye(e) {
  e.addEventListener("click", (t) => {
    t.target.href != null ? d.record(t.target.href, 0, 0, "") : d.record(t.currentTarget.href, 0, 0, "");
  });
}
function Xn() {
  document.addEventListener("DOMContentLoaded", function() {
    var e = document.getElementsByTagName("iframe");
    document.querySelectorAll("a").forEach((r) => {
      Ye(r);
    });
    for (var n = 0; n < e.length; n++)
      Ve(e[n]);
    var o = new MutationObserver(function(r) {
      r.forEach(function(s) {
        if (s.type == "childList")
          for (var a = 0; a < s.addedNodes.length; a++) {
            var c = s.addedNodes[a];
            c.tagName == "IFRAME" ? Ve(c) : c.tagName == "A" && Ye(c);
          }
      });
    });
    o.observe(document.body, { childList: !0, subtree: !0 });
  });
}
function Vn() {
  window.addEventListener("error", (e) => {
    let t = {
      name: "Window Error",
      status: "5xx",
      statusText: e.message || "Window Error"
    };
    d.recordfail("", t, "");
  }), window.addEventListener("unhandledrejection", (e) => {
    console.error("Unhandled rejection:", e.reason);
    let t = {
      name: "Unhandled Rejection",
      status: "5xx",
      statusText: e.reason.message || "Unhandled Rejection"
    };
    d.recordfail("", t, "");
  });
}
const te = {
  load: Gn,
  error: qn,
  beforeunload: Zn,
  open: Kn,
  contentLoaded: Xn,
  windowError: Vn
}, Yn = async (e = [1]) => {
  Array.isArray(e) || (e = [e]);
  let t = [!1, !1, !1], n = {
    match: "NOT UK",
    ip: "",
    loc: ""
  };
  const o = Intl.DateTimeFormat().resolvedOptions().timeZone, r = navigator.language || navigator.userLanguage;
  [
    "Europe/London",
    "Europe/Belfast",
    "Europe/Guernsey",
    "Europe/Isle_of_Man",
    "Europe/Jersey"
  ].includes(o) && (t[0] = !0), r.includes("GB") && (t[1] = !0);
  const a = "https://" + window.location.hostname + "/cdn-cgi/trace";
  return await fetch(a).then((u) => u.text()).then((u) => {
    const v = {};
    u.split(`
`).forEach((D) => {
      const [f, p] = D.split("=");
      f && p && (v[f.trim()] = p.trim());
    }), n.ip = v.ip || "", n.loc = v.loc || "", v.loc && v.loc.trim() === "GB" && (t[2] = !0);
  }).catch((u) => {
    console.warn("GET IP Data Fail:", u);
  }), e.some((u) => t[u - 1]) && (n.match = "UK"), n;
}, Qn = {
  getLocating: Yn
}, eo = XMLHttpRequest.prototype.open;
if (typeof window < "u")
  try {
    Rn(eo), Pn(window, window.fetch), te.load(), te.error(), te.open(), te.beforeunload(), te.contentLoaded();
  } catch (e) {
    console.warn("modifyFetch patch failed:", e);
  }
var We = "";
i.setSocketConfig({
  socketUrl: et,
  webSocket: null
});
const to = (e, t, n) => {
  let o = et + e;
  console.log("JBL Version:v20260309-2 " + o), We = e, i.createWebSocket(We, t, n);
}, no = async (e, t) => {
  I.setHealthFun(t), await i.createWebSocket(e, "", {}), I.sendHealthStream();
}, oo = (e, t, n, o, r) => {
  x.upsert(e, t, n, o, r);
}, ro = () => {
  x.remove();
}, so = (e, t, n) => {
  d.sendWebSiteLog(e, t, n);
}, ao = (e, t, n, o) => {
  zn.sendCdnMs(e, t, n, o);
}, io = (e, t, n) => {
  X.setGroupInfo(e, t, n);
}, lo = async (e, t) => (await X.getGroupData(We, e, t), X.groupResultObj), co = (e, t) => {
  ke.testSpeedToHlsjs(e, t);
}, uo = (e) => ke.createHls(e), fo = (e, t) => {
  Me.testSpeedToFlvjs(e, t);
}, go = (e, t) => {
  Q.testSpeedToMpegjs(e, t);
}, mo = (e, t, n) => {
  Q.sendPunishment(e, t, n);
}, po = (e, t) => {
  Q.sendCodeData(e, t);
}, ho = () => Q.getBuffer(), vo = () => i.resourceUrlObj, bo = (e) => S(e), wo = (e) => Mn.sendData(e), So = (e) => {
  An(e);
}, _o = {
  connect: to,
  getHealthStream: no,
  upsert: oo,
  remove: ro,
  sendWebLog: so,
  sendCdnMs: ao,
  testLine: io,
  getGroupResult: lo,
  testHls: co,
  testSpeedHls: uo,
  testFlv: fo,
  testMpeg: go,
  sendMpegErrCode: mo,
  sendMpegCodeData: po,
  getMpegBuffer: ho,
  getResourceUrl: vo,
  extractHostname: bo,
  sendUserInfo: wo,
  getLocating: Qn.getLocating,
  attachWebSocket: So
};
export {
  So as attachWebSocket,
  to as connect,
  _o as default,
  bo as extractHostname,
  lo as getGroupResult,
  no as getHealthStream,
  ho as getMpegBuffer,
  vo as getResourceUrl,
  ro as remove,
  ao as sendCdnMs,
  po as sendMpegCodeData,
  mo as sendMpegErrCode,
  wo as sendUserInfo,
  so as sendWebLog,
  fo as testFlv,
  co as testHls,
  io as testLine,
  go as testMpeg,
  uo as testSpeedHls,
  oo as upsert
};
