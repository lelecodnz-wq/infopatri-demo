(function () { const Tl = document.createElement("link").relList; if (Tl && Tl.supports && Tl.supports("modulepreload"))
    return; for (const j of document.querySelectorAll('link[rel="modulepreload"]'))
    h(j); new MutationObserver(j => { for (const L of j)
    if (L.type === "childList")
        for (const El of L.addedNodes)
            El.tagName === "LINK" && El.rel === "modulepreload" && h(El); }).observe(document, { childList: !0, subtree: !0 }); function k(j) { const L = {}; return j.integrity && (L.integrity = j.integrity), j.referrerPolicy && (L.referrerPolicy = j.referrerPolicy), j.crossOrigin === "use-credentials" ? L.credentials = "include" : j.crossOrigin === "anonymous" ? L.credentials = "omit" : L.credentials = "same-origin", L; } function h(j) { if (j.ep)
    return; j.ep = !0; const L = k(j); fetch(j.href, L); } })();
function tr(O) { return O && O.__esModule && Object.prototype.hasOwnProperty.call(O, "default") ? O.default : O; }
var go = { exports: {} }, tn = {};
var $d;
function ur() { if ($d)
    return tn; $d = 1; var O = Symbol.for("react.transitional.element"), Tl = Symbol.for("react.fragment"); function k(h, j, L) { var El = null; if (L !== void 0 && (El = "" + L), j.key !== void 0 && (El = "" + j.key), "key" in j) {
    L = {};
    for (var _ in j)
        _ !== "key" && (L[_] = j[_]);
}
else
    L = j; return j = L.ref, { $$typeof: O, type: h, key: El, ref: j !== void 0 ? j : null, props: L }; } return tn.Fragment = Tl, tn.jsx = k, tn.jsxs = k, tn; }
var Wd;
function ar() { return Wd || (Wd = 1, go.exports = ur()), go.exports; }
var yr = ar(), So = { exports: {} }, Q = {};
var Fd;
function er() { if (Fd)
    return Q; Fd = 1; var O = Symbol.for("react.transitional.element"), Tl = Symbol.for("react.portal"), k = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), j = Symbol.for("react.profiler"), L = Symbol.for("react.consumer"), El = Symbol.for("react.context"), _ = Symbol.for("react.forward_ref"), dl = Symbol.for("react.suspense"), K = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), Y = Symbol.for("react.view_transition"), _l = Symbol.iterator; function Il(v) { return v === null || typeof v != "object" ? null : (v = _l && v[_l] || v["@@iterator"], typeof v == "function" ? v : null); } var Ol = { isMounted: function () { return !1; }, enqueueForceUpdate: function () { }, enqueueReplaceState: function () { }, enqueueSetState: function () { } }, cl = Object.assign, Zl = {}; function Fl(v, b, H) { this.props = v, this.context = b, this.refs = Zl, this.updater = H || Ol; } Fl.prototype.isReactComponent = {}, Fl.prototype.setState = function (v, b) { if (typeof v != "object" && typeof v != "function" && v != null)
    throw Error("takes an object of state variables to update or a function which returns an object of state variables."); this.updater.enqueueSetState(this, v, b, "setState"); }, Fl.prototype.forceUpdate = function (v) { this.updater.enqueueForceUpdate(this, v, "forceUpdate"); }; function Pl() { } Pl.prototype = Fl.prototype; function pl(v, b, H) { this.props = v, this.context = b, this.refs = Zl, this.updater = H || Ol; } var zt = pl.prototype = new Pl; zt.constructor = pl, cl(zt, Fl.prototype), zt.isPureReactComponent = !0; var ql = Array.isArray; function x() { } var P = { H: null, A: null, T: null, S: null }, R = Object.prototype.hasOwnProperty; function I(v, b, H) { var q = H.ref; return { $$typeof: O, type: v, key: b, ref: q !== void 0 ? q : null, props: H }; } function Dl(v, b) { return I(v.type, b, v.props); } function lt(v) { return typeof v == "object" && v !== null && v.$$typeof === O; } function Qt(v) { var b = { "=": "=0", ":": "=2" }; return "$" + v.replace(/[=:]/g, function (H) { return b[H]; }); } var Ku = /\/+/g; function Bl(v, b) { return typeof v == "object" && v !== null && v.key != null ? Qt("" + v.key) : b.toString(36); } function A(v) { switch (v.status) {
    case "fulfilled": return v.value;
    case "rejected": throw v.reason;
    default: switch (typeof v.status == "string" ? v.then(x, x) : (v.status = "pending", v.then(function (b) { v.status === "pending" && (v.status = "fulfilled", v.value = b); }, function (b) { v.status === "pending" && (v.status = "rejected", v.reason = b); })), v.status) {
        case "fulfilled": return v.value;
        case "rejected": throw v.reason;
    }
} throw v; } function B(v, b, H, q, tl) { var ul = typeof v; (ul === "undefined" || ul === "boolean") && (v = null); var el = !1; if (v === null)
    el = !0;
else
    switch (ul) {
        case "bigint":
        case "string":
        case "number":
            el = !0;
            break;
        case "object": switch (v.$$typeof) {
            case O:
            case Tl:
                el = !0;
                break;
            case U: return el = v._init, B(el(v._payload), b, H, q, tl);
        }
    } if (el)
    return tl = tl(v), el = q === "" ? "." + Bl(v, 0) : q, ql(tl) ? (H = "", el != null && (H = el.replace(Ku, "$&/") + "/"), B(tl, b, H, "", function (lu) { return lu; })) : tl != null && (lt(tl) && (tl = Dl(tl, H + (tl.key == null || v && v.key === tl.key ? "" : ("" + tl.key).replace(Ku, "$&/") + "/") + el)), b.push(tl)), 1; el = 0; var M = q === "" ? "." : q + ":"; if (ql(v))
    for (var X = 0; X < v.length; X++)
        q = v[X], ul = M + Bl(q, X), el += B(q, b, H, ul, tl);
else if (X = Il(v), typeof X == "function")
    for (v = X.call(v), X = 0; !(q = v.next()).done;)
        q = q.value, ul = M + Bl(q, X++), el += B(q, b, H, ul, tl);
else if (ul === "object") {
    if (typeof v.then == "function")
        return B(A(v), b, H, q, tl);
    throw b = String(v), Error("Objects are not valid as a React child (found: " + (b === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
} return el; } function G(v, b, H) { if (v == null)
    return v; var q = [], tl = 0; return B(v, q, "", "", function (ul) { return b.call(H, ul, tl++); }), q; } function sl(v) { if (v._status === -1) {
    var b = v._result, H = b();
    H.then(function (q) { (v._status === 0 || v._status === -1) && (v._status = 1, v._result = q, H.status === void 0 && (H.status = "fulfilled", H.value = q)); }, function (q) { (v._status === 0 || v._status === -1) && (v._status = 2, v._result = q, H.status === void 0 && (H.status = "rejected", H.reason = q)); }), v._status === -1 && (v._status = 0, v._result = H);
} if (v._status === 1)
    return v._result.default; throw v._result; } var fl = typeof reportError == "function" ? reportError : function (v) { if (typeof window == "object" && typeof window.ErrorEvent == "function") {
    var b = new window.ErrorEvent("error", { bubbles: !0, cancelable: !0, message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v), error: v });
    if (!window.dispatchEvent(b))
        return;
}
else if (typeof process == "object" && typeof process.emit == "function") {
    process.emit("uncaughtException", v);
    return;
} console.error(v); }; function Ht(v) { var b = P.T, H = {}; H.types = b !== null ? b.types : null, P.T = H; try {
    var q = v(), tl = P.S;
    tl !== null && tl(H, q), typeof q == "object" && q !== null && typeof q.then == "function" && q.then(x, fl);
}
catch (ul) {
    fl(ul);
}
finally {
    b !== null && H.types !== null && (b.types = H.types), P.T = b;
} } function Pt(v) { var b = P.T; if (b !== null) {
    var H = b.types;
    H === null ? b.types = [v] : H.indexOf(v) === -1 && H.push(v);
}
else
    Ht(Pt.bind(null, v)); } var Ju = { map: G, forEach: function (v, b, H) { G(v, function () { b.apply(this, arguments); }, H); }, count: function (v) { var b = 0; return G(v, function () { b++; }), b; }, toArray: function (v) { return G(v, function (b) { return b; }) || []; }, only: function (v) { if (!lt(v))
        throw Error("React.Children.only expected to receive a single React element child."); return v; } }; return Q.Activity = S, Q.Children = Ju, Q.Component = Fl, Q.Fragment = k, Q.Profiler = j, Q.PureComponent = pl, Q.StrictMode = h, Q.Suspense = dl, Q.ViewTransition = Y, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P, Q.__COMPILER_RUNTIME = { __proto__: null, c: function (v) { return P.H.useMemoCache(v); } }, Q.addTransitionType = Pt, Q.cache = function (v) { return function () { return v.apply(null, arguments); }; }, Q.cacheSignal = function () { return null; }, Q.cloneElement = function (v, b, H) { if (v == null)
    throw Error("The argument must be a React element, but you passed " + v + "."); var q = cl({}, v.props), tl = v.key; if (b != null)
    for (ul in b.key !== void 0 && (tl = "" + b.key), b)
        !R.call(b, ul) || ul === "key" || ul === "__self" || ul === "__source" || ul === "ref" && b.ref === void 0 || (q[ul] = b[ul]); var ul = arguments.length - 2; if (ul === 1)
    q.children = H;
else if (1 < ul) {
    for (var el = Array(ul), M = 0; M < ul; M++)
        el[M] = arguments[M + 2];
    q.children = el;
} return I(v.type, tl, q); }, Q.createContext = function (v) { return v = { $$typeof: El, _currentValue: v, _currentValue2: v, _threadCount: 0, Provider: null, Consumer: null }, v.Provider = v, v.Consumer = { $$typeof: L, _context: v }, v; }, Q.createElement = function (v, b, H) { var q, tl = {}, ul = null; if (b != null)
    for (q in b.key !== void 0 && (ul = "" + b.key), b)
        R.call(b, q) && q !== "key" && q !== "__self" && q !== "__source" && (tl[q] = b[q]); var el = arguments.length - 2; if (el === 1)
    tl.children = H;
else if (1 < el) {
    for (var M = Array(el), X = 0; X < el; X++)
        M[X] = arguments[X + 2];
    tl.children = M;
} if (v && v.defaultProps)
    for (q in el = v.defaultProps, el)
        tl[q] === void 0 && (tl[q] = el[q]); return I(v, ul, tl); }, Q.createRef = function () { return { current: null }; }, Q.forwardRef = function (v) { return { $$typeof: _, render: v }; }, Q.isValidElement = lt, Q.lazy = function (v) { return { $$typeof: U, _payload: { _status: -1, _result: v }, _init: sl }; }, Q.memo = function (v, b) { return { $$typeof: K, type: v, compare: b === void 0 ? null : b }; }, Q.startTransition = Ht, Q.unstable_useCacheRefresh = function () { return P.H.useCacheRefresh(); }, Q.use = function (v) { return P.H.use(v); }, Q.useActionState = function (v, b, H) { return P.H.useActionState(v, b, H); }, Q.useCallback = function (v, b) { return P.H.useCallback(v, b); }, Q.useContext = function (v) { return P.H.useContext(v); }, Q.useDebugValue = function () { }, Q.useDeferredValue = function (v, b) { return P.H.useDeferredValue(v, b); }, Q.useEffect = function (v, b) { return P.H.useEffect(v, b); }, Q.useEffectEvent = function (v) { return P.H.useEffectEvent(v); }, Q.useId = function () { return P.H.useId(); }, Q.useImperativeHandle = function (v, b, H) { return P.H.useImperativeHandle(v, b, H); }, Q.useInsertionEffect = function (v, b) { return P.H.useInsertionEffect(v, b); }, Q.useLayoutEffect = function (v, b) { return P.H.useLayoutEffect(v, b); }, Q.useMemo = function (v, b) { return P.H.useMemo(v, b); }, Q.useOptimistic = function (v, b) { return P.H.useOptimistic(v, b); }, Q.useReducer = function (v, b, H) { return P.H.useReducer(v, b, H); }, Q.useRef = function (v) { return P.H.useRef(v); }, Q.useState = function (v) { return P.H.useState(v); }, Q.useSyncExternalStore = function (v, b, H) { return P.H.useSyncExternalStore(v, b, H); }, Q.useTransition = function () { return P.H.useTransition(); }, Q.version = "19.3.1", Q; }
var kd;
function _o() { return kd || (kd = 1, So.exports = er()), So.exports; }
var nr = _o();
const sr = tr(nr);
var To = { exports: {} }, un = {}, Eo = { exports: {} }, bo = {};
var Id;
function fr() { return Id || (Id = 1, (function (O) { function Tl(A, B) { var G = A.length; A.push(B); l: for (; 0 < G;) {
    var sl = G - 1 >>> 1, fl = A[sl];
    if (0 < j(fl, B))
        A[sl] = B, A[G] = fl, G = sl;
    else
        break l;
} } function k(A) { return A.length === 0 ? null : A[0]; } function h(A) { if (A.length === 0)
    return null; var B = A[0], G = A.pop(); if (G !== B) {
    A[0] = G;
    l: for (var sl = 0, fl = A.length, Ht = fl >>> 1; sl < Ht;) {
        var Pt = 2 * (sl + 1) - 1, Ju = A[Pt], v = Pt + 1, b = A[v];
        if (0 > j(Ju, G))
            v < fl && 0 > j(b, Ju) ? (A[sl] = b, A[v] = G, sl = v) : (A[sl] = Ju, A[Pt] = G, sl = Pt);
        else if (v < fl && 0 > j(b, G))
            A[sl] = b, A[v] = G, sl = v;
        else
            break l;
    }
} return B; } function j(A, B) { var G = A.sortIndex - B.sortIndex; return G !== 0 ? G : A.id - B.id; } if (O.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
    var L = performance;
    O.unstable_now = function () { return L.now(); };
}
else {
    var El = Date, _ = El.now();
    O.unstable_now = function () { return El.now() - _; };
} var dl = [], K = [], U = 1, S = null, Y = 3, _l = !1, Il = !1, Ol = !1, cl = !1, Zl = typeof setTimeout == "function" ? setTimeout : null, Fl = typeof clearTimeout == "function" ? clearTimeout : null, Pl = typeof setImmediate < "u" ? setImmediate : null; function pl(A) { for (var B = k(K); B !== null;) {
    if (B.callback === null)
        h(K);
    else if (B.startTime <= A)
        h(K), B.sortIndex = B.expirationTime, Tl(dl, B);
    else
        break;
    B = k(K);
} } function zt(A) { if (Ol = !1, pl(A), !Il)
    if (k(dl) !== null)
        Il = !0, ql || (ql = !0, lt());
    else {
        var B = k(K);
        B !== null && Bl(zt, B.startTime - A);
    } } var ql = !1, x = -1, P = 5, R = -1; function I() { return cl ? !0 : !(O.unstable_now() - R < P); } function Dl() { if (cl = !1, ql) {
    var A = O.unstable_now();
    R = A;
    var B = !0;
    try {
        l: {
            Il = !1, Ol && (Ol = !1, Fl(x), x = -1), _l = !0;
            var G = Y;
            try {
                t: {
                    for (pl(A), S = k(dl); S !== null && !(S.expirationTime > A && I());) {
                        var sl = S.callback;
                        if (typeof sl == "function") {
                            S.callback = null, Y = S.priorityLevel;
                            var fl = sl(S.expirationTime <= A);
                            if (A = O.unstable_now(), typeof fl == "function") {
                                S.callback = fl, pl(A), B = !0;
                                break t;
                            }
                            S === k(dl) && h(dl), pl(A);
                        }
                        else
                            h(dl);
                        S = k(dl);
                    }
                    if (S !== null)
                        B = !0;
                    else {
                        var Ht = k(K);
                        Ht !== null && Bl(zt, Ht.startTime - A), B = !1;
                    }
                }
                break l;
            }
            finally {
                S = null, Y = G, _l = !1;
            }
            B = void 0;
        }
    }
    finally {
        B ? lt() : ql = !1;
    }
} } var lt; if (typeof Pl == "function")
    lt = function () { Pl(Dl); };
else if (typeof MessageChannel < "u") {
    var Qt = new MessageChannel, Ku = Qt.port2;
    Qt.port1.onmessage = Dl, lt = function () { Ku.postMessage(null); };
}
else
    lt = function () { Zl(Dl, 0); }; function Bl(A, B) { x = Zl(function () { A(O.unstable_now()); }, B); } O.unstable_IdlePriority = 5, O.unstable_ImmediatePriority = 1, O.unstable_LowPriority = 4, O.unstable_NormalPriority = 3, O.unstable_Profiling = null, O.unstable_UserBlockingPriority = 2, O.unstable_cancelCallback = function (A) { A.callback = null; }, O.unstable_forceFrameRate = function (A) { 0 > A || 125 < A ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < A ? Math.floor(1e3 / A) : 5; }, O.unstable_getCurrentPriorityLevel = function () { return Y; }, O.unstable_next = function (A) { switch (Y) {
    case 1:
    case 2:
    case 3:
        var B = 3;
        break;
    default: B = Y;
} var G = Y; Y = B; try {
    return A();
}
finally {
    Y = G;
} }, O.unstable_requestPaint = function () { cl = !0; }, O.unstable_runWithPriority = function (A, B) { switch (A) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5: break;
    default: A = 3;
} var G = Y; Y = A; try {
    return B();
}
finally {
    Y = G;
} }, O.unstable_scheduleCallback = function (A, B, G) { var sl = O.unstable_now(); switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? sl + G : sl) : G = sl, A) {
    case 1:
        var fl = -1;
        break;
    case 2:
        fl = 250;
        break;
    case 5:
        fl = 1073741823;
        break;
    case 4:
        fl = 1e4;
        break;
    default: fl = 5e3;
} return fl = G + fl, A = { id: U++, callback: B, priorityLevel: A, startTime: G, expirationTime: fl, sortIndex: -1 }, G > sl ? (A.sortIndex = G, Tl(K, A), k(dl) === null && A === k(K) && (Ol ? (Fl(x), x = -1) : Ol = !0, Bl(zt, G - sl))) : (A.sortIndex = fl, Tl(dl, A), Il || _l || (Il = !0, ql || (ql = !0, lt()))), A; }, O.unstable_shouldYield = I, O.unstable_wrapCallback = function (A) { var B = Y; return function () { var G = Y; Y = B; try {
    return A.apply(this, arguments);
}
finally {
    Y = G;
} }; }; })(bo)), bo; }
var Pd;
function ir() { return Pd || (Pd = 1, Eo.exports = fr()), Eo.exports; }
var zo = { exports: {} }, Wl = {};
var ly;
function cr() { if (ly)
    return Wl; ly = 1; var O = _o(); function Tl(U) { var S = "https://react.dev/errors/" + U; if (1 < arguments.length) {
    S += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var Y = 2; Y < arguments.length; Y++)
        S += "&args[]=" + encodeURIComponent(arguments[Y]);
} return "Minified React error #" + U + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."; } function k() { } var h = { d: { f: k, r: function () { throw Error(Tl(522)); }, D: k, C: k, L: k, m: k, X: k, S: k, M: k }, p: 0, findDOMNode: null }, j = Symbol.for("react.portal"), L = Symbol.for("react.recoverable"), El = Symbol.for("react.optimistic_key"); function _(U, S, Y) { var _l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null; return { $$typeof: j, key: _l == null ? null : _l === El ? El : "" + _l, children: U, containerInfo: S, implementation: Y }; } var dl = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE; function K(U, S) { if (U === "font")
    return ""; if (typeof S == "string")
    return S === "use-credentials" ? S : ""; } return Wl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = h, Wl.browser = function (U) { return { $$typeof: L, _reason: U }; }, Wl.createPortal = function (U, S) { var Y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null; if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
    throw Error(Tl(299)); return _(U, S, null, Y); }, Wl.flushSync = function (U) { var S = dl.T, Y = h.p; try {
    if (dl.T = null, h.p = 2, U)
        return U();
}
finally {
    dl.T = S, h.p = Y, h.d.f();
} }, Wl.preconnect = function (U, S) { typeof U == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, h.d.C(U, S)); }, Wl.prefetchDNS = function (U) { typeof U == "string" && h.d.D(U); }, Wl.preinit = function (U, S) { if (typeof U == "string" && S && typeof S.as == "string") {
    var Y = S.as, _l = K(Y, S.crossOrigin), Il = typeof S.integrity == "string" ? S.integrity : void 0, Ol = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
    Y === "style" ? h.d.S(U, typeof S.precedence == "string" ? S.precedence : void 0, { crossOrigin: _l, integrity: Il, fetchPriority: Ol }) : Y === "script" && h.d.X(U, { crossOrigin: _l, integrity: Il, fetchPriority: Ol, nonce: typeof S.nonce == "string" ? S.nonce : void 0 });
} }, Wl.preinitModule = function (U, S) { if (typeof U == "string")
    if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
            var Y = K(S.as, S.crossOrigin);
            h.d.M(U, { crossOrigin: Y, integrity: typeof S.integrity == "string" ? S.integrity : void 0, nonce: typeof S.nonce == "string" ? S.nonce : void 0, fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0 });
        }
    }
    else
        S == null && h.d.M(U); }, Wl.preload = function (U, S) { if (typeof U == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
    var Y = S.as, _l = K(Y, S.crossOrigin);
    h.d.L(U, Y, { crossOrigin: _l, integrity: typeof S.integrity == "string" ? S.integrity : void 0, nonce: typeof S.nonce == "string" ? S.nonce : void 0, type: typeof S.type == "string" ? S.type : void 0, fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0, referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0, imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0, imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0, media: typeof S.media == "string" ? S.media : void 0 });
} }, Wl.preloadModule = function (U, S) { if (typeof U == "string")
    if (S) {
        var Y = K(S.as, S.crossOrigin);
        h.d.m(U, { as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0, crossOrigin: Y, integrity: typeof S.integrity == "string" ? S.integrity : void 0, nonce: typeof S.nonce == "string" ? S.nonce : void 0, fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0 });
    }
    else
        h.d.m(U); }, Wl.requestFormReset = function (U) { h.d.r(U); }, Wl.unstable_batchedUpdates = function (U, S) { return U(S); }, Wl.useFormState = function (U, S, Y) { return dl.H.useFormState(U, S, Y); }, Wl.useFormStatus = function () { return dl.H.useHostTransitionStatus(); }, Wl.version = "19.3.1", Wl; }
var ty;
function or() { if (ty)
    return zo.exports; ty = 1; function O() { if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O);
    }
    catch (Tl) {
        console.error(Tl);
    } } return O(), zo.exports = cr(), zo.exports; }
var uy;
function vr() {
    if (uy)
        return un;
    uy = 1;
    var O = ir(), Tl = _o(), k = or();
    function h(l) { var t = "https://react.dev/errors/" + l; if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var u = 2; u < arguments.length; u++)
            t += "&args[]=" + encodeURIComponent(arguments[u]);
    } return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."; }
    function j(l) { return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11); }
    function L(l) { for (var t = l, u = t; u && !u.alternate;)
        t = u, (t.flags & 4098) !== 0 && (l = t.return), u = t.return; for (; t.return;)
        t = t.return; return t.tag === 3 ? l : null; }
    function El(l) { if (l.tag === 13) {
        var t = l.memoizedState;
        if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null)
            return t.dehydrated;
    } return null; }
    function _(l) { if (l.tag === 31) {
        var t = l.memoizedState;
        if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null)
            return t.dehydrated;
    } return null; }
    function dl(l) { if (L(l) !== l)
        throw Error(h(188)); }
    function K(l) { var t = l.alternate; if (!t) {
        if (t = L(l), t === null)
            throw Error(h(188));
        return t !== l ? null : l;
    } for (var u = l, a = t;;) {
        var e = u.return;
        if (e === null)
            break;
        var n = e.alternate;
        if (n === null) {
            if (a = e.return, a !== null) {
                u = a;
                continue;
            }
            break;
        }
        if (e.child === n.child) {
            for (n = e.child; n;) {
                if (n === u)
                    return dl(e), l;
                if (n === a)
                    return dl(e), t;
                n = n.sibling;
            }
            throw Error(h(188));
        }
        if (u.return !== a.return)
            u = e, a = n;
        else {
            for (var f = !1, i = e.child; i;) {
                if (i === u) {
                    f = !0, u = e, a = n;
                    break;
                }
                if (i === a) {
                    f = !0, a = e, u = n;
                    break;
                }
                i = i.sibling;
            }
            if (!f) {
                for (i = n.child; i;) {
                    if (i === u) {
                        f = !0, u = n, a = e;
                        break;
                    }
                    if (i === a) {
                        f = !0, a = n, u = e;
                        break;
                    }
                    i = i.sibling;
                }
                if (!f)
                    throw Error(h(189));
            }
        }
        if (u.alternate !== a)
            throw Error(h(190));
    } if (u.tag !== 3)
        throw Error(h(188)); return u.stateNode.current === u ? l : t; }
    function U(l) { var t = l.tag; if (t === 5 || t === 26 || t === 27 || t === 6)
        return l; for (l = l.child; l !== null;) {
        if (t = U(l), t !== null)
            return t;
        l = l.sibling;
    } return null; }
    function S(l, t, u, a, e, n) { for (; l !== null;) {
        if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && u(l, a, e, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && S(l.child, t, u, a, e, n))
            return !0;
        l = l.sibling;
    } return !1; }
    function Y(l) { for (l = l.return; l !== null;) {
        if (l.tag === 3 || l.tag === 5 || l.tag === 27)
            return l;
        l = l.return;
    } return null; }
    function _l(l) { var t = !1; for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27));)
        l = l.return; return t; }
    function Il(l) { var t = [null, null], u = Y(l); return u === null || Ol(t, l, u.child, { foundSelf: !1 }), t; }
    function Ol(l, t, u, a) { for (; u !== null;) {
        if (u === t)
            a.foundSelf = !0;
        else if (u.tag === 5 || u.tag === 27 || u.tag === 6) {
            if (a.foundSelf)
                return l[1] = u, !0;
            l[0] = u;
        }
        else if ((u.tag !== 22 || u.memoizedState === null) && Ol(l, t, u.child, a))
            return !0;
        u = u.sibling;
    } return !1; }
    function cl(l) { switch (l.tag) {
        case 5:
        case 27:
        case 6: return l.stateNode;
        case 3: return l.stateNode.containerInfo;
        default: throw Error(h(559));
    } }
    var Zl = null, Fl = null;
    function Pl(l, t, u) { return l === u ? !0 : l === t ? (Zl = l, !0) : !1; }
    function pl(l, t, u) { return l === u ? (Fl = l, !1) : l === t ? (Fl !== null && (Zl = l), !0) : !1; }
    function zt(l) { if (l === null)
        return null; do
        l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3); return l || null; }
    function ql(l, t, u) { for (var a = 0, e = l; e; e = u(e))
        a++; e = 0; for (var n = t; n; n = u(n))
        e++; for (; 0 < a - e;)
        l = u(l), a--; for (; 0 < e - a;)
        t = u(t), e--; for (; a--;) {
        if (l === t || t !== null && l === t.alternate)
            return l;
        l = u(l), t = u(t);
    } return null; }
    var x = Object.assign, P = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), Dl = Symbol.for("react.fragment"), lt = Symbol.for("react.strict_mode"), Qt = Symbol.for("react.profiler"), Ku = Symbol.for("react.consumer"), Bl = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), sl = Symbol.for("react.memo"), fl = Symbol.for("react.lazy"), Ht = Symbol.for("react.activity"), Pt = Symbol.for("react.legacy_hidden"), Ju = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), b = Symbol.for("react.recoverable"), H = Symbol.iterator;
    function q(l) { return l === null || typeof l != "object" ? null : (l = H && l[H] || l["@@iterator"], typeof l == "function" ? l : null); }
    var tl = Symbol.for("react.client.reference");
    function ul(l) { if (l == null)
        return null; if (typeof l == "function")
        return l.$$typeof === tl ? null : l.displayName || l.name || null; if (typeof l == "string")
        return l; switch (l) {
        case Dl: return "Fragment";
        case Qt: return "Profiler";
        case lt: return "StrictMode";
        case B: return "Suspense";
        case G: return "SuspenseList";
        case Ht: return "Activity";
        case v: return "ViewTransition";
    } if (typeof l == "object")
        switch (l.$$typeof) {
            case I: return "Portal";
            case Bl: return l.displayName || "Context";
            case Ku: return (l._context.displayName || "Context") + ".Consumer";
            case A:
                var t = l.render;
                return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
            case sl: return t = l.displayName || null, t !== null ? t : ul(l.type) || "Memo";
            case fl:
                t = l._payload, l = l._init;
                try {
                    return ul(l(t));
                }
                catch { }
        } return null; }
    var el = Array.isArray, M = Tl.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, X = k.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lu = { pending: !1, data: null, method: null, action: null }, pf = [], ha = -1;
    function jt(l) { return { current: l }; }
    function Vl(l) { 0 > ha || (l.current = pf[ha], pf[ha] = null, ha--); }
    function hl(l, t) { ha++, pf[ha] = l.current, l.current = t; }
    var Zt = jt(null), ie = jt(null), hu = jt(null), an = jt(null);
    function en(l, t) { switch (hl(hu, t), hl(ie, l), hl(Zt, null), t.nodeType) {
        case 9:
        case 11:
            l = (l = t.documentElement) && (l = l.namespaceURI) ? ad(l) : 0;
            break;
        default: if (l = t.tagName, t = t.namespaceURI)
            t = ad(t), l = ed(t, l);
        else
            switch (l) {
                case "svg":
                    l = 1;
                    break;
                case "math":
                    l = 2;
                    break;
                default: l = 0;
            }
    } Vl(Zt), hl(Zt, l); }
    function ga() { Vl(Zt), Vl(ie), Vl(hu); }
    function Bf(l) { var t = l.memoizedState; t !== null && (ee._currentValue = t.memoizedState, hl(an, l)), t = Zt.current; var u = ed(t, l.type); t !== u && (hl(ie, l), hl(Zt, u)); }
    function nn(l) { ie.current === l && (Vl(Zt), Vl(ie)), an.current === l && (Vl(an), ee._currentValue = lu); }
    var Gf, Oo;
    function gu(l) {
        if (Gf === void 0)
            try {
                throw Error();
            }
            catch (u) {
                var t = u.stack.trim().match(/\n( *(at )?)/);
                Gf = t && t[1] || "", Oo = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
            }
        return `
` + Gf + l + Oo;
    }
    var Xf = !1;
    function Qf(l, t) {
        if (!l || Xf)
            return "";
        Xf = !0;
        var u = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = { DetermineComponentFrameRoot: function () { try {
                    if (t) {
                        var E = function () { throw Error(); };
                        if (Object.defineProperty(E.prototype, "props", { set: function () { throw Error(); } }), typeof Reflect == "object" && Reflect.construct) {
                            try {
                                Reflect.construct(E, []);
                            }
                            catch (z) {
                                var m = z;
                            }
                            Reflect.construct(l, [], E);
                        }
                        else {
                            try {
                                E.call();
                            }
                            catch (z) {
                                m = z;
                            }
                            E = !1;
                            try {
                                var r = Object.getOwnPropertyDescriptor(l.prototype, "props");
                                Object.defineProperty(l.prototype, "props", { configurable: !0, set: function () { throw Error(); } }), E = !0, new l;
                            }
                            finally {
                                E && (r !== void 0 ? Object.defineProperty(l.prototype, "props", r) : delete l.prototype.props);
                            }
                        }
                    }
                    else {
                        try {
                            throw Error();
                        }
                        catch (z) {
                            m = z;
                        }
                        (E = l()) && typeof E.catch == "function" && E.catch(function () { });
                    }
                }
                catch (z) {
                    if (z && m && typeof z.stack == "string")
                        return [z.stack, m.stack];
                } return [null, null]; } };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var e = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            e && e.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
            var n = a.DetermineComponentFrameRoot(), f = n[0], i = n[1];
            if (f && i) {
                var c = f.split(`
`), y = i.split(`
`);
                for (e = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot");)
                    a++;
                for (; e < y.length && !y[e].includes("DetermineComponentFrameRoot");)
                    e++;
                if (a === c.length || e === y.length)
                    for (a = c.length - 1, e = y.length - 1; 1 <= a && 0 <= e && c[a] !== y[e];)
                        e--;
                for (; 1 <= a && 0 <= e; a--, e--)
                    if (c[a] !== y[e]) {
                        if (a !== 1 || e !== 1)
                            do
                                if (a--, e--, 0 > e || c[a] !== y[e]) {
                                    var g = `
` + c[a].replace(" at new ", " at ");
                                    return l.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", l.displayName)), g;
                                }
                            while (1 <= a && 0 <= e);
                        break;
                    }
            }
        }
        finally {
            Xf = !1, Error.prepareStackTrace = u;
        }
        return (u = l ? l.displayName || l.name : "") ? gu(u) : "";
    }
    function ny(l, t) { switch (l.tag) {
        case 26:
        case 27:
        case 5: return gu(l.type);
        case 16: return gu("Lazy");
        case 13: return l.child !== t && t !== null ? gu("Suspense Fallback") : gu("Suspense");
        case 19: return gu("SuspenseList");
        case 0:
        case 15: return Qf(l.type, !1);
        case 11: return Qf(l.type.render, !1);
        case 1: return Qf(l.type, !0);
        case 31: return gu("Activity");
        case 30: return gu("ViewTransition");
        default: return "";
    } }
    function Ao(l) {
        try {
            var t = "", u = null;
            do
                t += ny(l, u), u = l, l = l.return;
            while (l);
            return t;
        }
        catch (a) {
            return `
Error generating stack: ` + a.message + `
` + a.stack;
        }
    }
    var jf = Object.prototype.hasOwnProperty, Zf = O.unstable_scheduleCallback, Vf = O.unstable_cancelCallback, fy = O.unstable_shouldYield, iy = O.unstable_requestPaint, mt = O.unstable_now, cy = O.unstable_getCurrentPriorityLevel, No = O.unstable_ImmediatePriority, Do = O.unstable_UserBlockingPriority, fn = O.unstable_NormalPriority, oy = O.unstable_LowPriority, Mo = O.unstable_IdlePriority, vy = O.log, my = O.unstable_setDisableYieldValue, ce = null, dt = null;
    function Su(l) { if (typeof vy == "function" && my(l), dt && typeof dt.setStrictMode == "function")
        try {
            dt.setStrictMode(ce, l);
        }
        catch { } }
    var yt = Math.clz32 ? Math.clz32 : sy, dy = Math.log, yy = Math.LN2;
    function sy(l) { return l >>>= 0, l === 0 ? 32 : 31 - (dy(l) / yy | 0) | 0; }
    var cn = 256, on = 262144, vn = 4194304;
    function wu(l) { var t = l & 42; if (t !== 0)
        return t; switch (l & -l) {
        case 1: return 1;
        case 2: return 2;
        case 4: return 4;
        case 8: return 8;
        case 16: return 16;
        case 32: return 32;
        case 64: return 64;
        case 128: return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072: return l & -l;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152: return l & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432: return l & 62914560;
        case 67108864: return 67108864;
        case 134217728: return 134217728;
        case 268435456: return 268435456;
        case 536870912: return 536870912;
        case 1073741824: return 0;
        default: return l;
    } }
    function mn(l, t, u) { var a = l.pendingLanes; if (a === 0)
        return 0; var e = 0, n = l.suspendedLanes, f = l.pingedLanes; l = l.warmLanes; var i = a & 134217727; return i !== 0 ? (a = i & ~n, a !== 0 ? e = wu(a) : (f &= i, f !== 0 ? e = wu(f) : u || (u = i & ~l, u !== 0 && (e = wu(u))))) : (i = a & ~n, i !== 0 ? e = wu(i) : f !== 0 ? e = wu(f) : u || (u = a & ~l, u !== 0 && (e = wu(u)))), e === 0 ? 0 : t !== 0 && t !== e && (t & n) === 0 && (n = e & -e, u = t & -t, n >= u || n === 32 && (u & 4194048) !== 0) ? t : e; }
    function oe(l, t) { return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0; }
    function Uo(l, t) { (t & 8) !== 0 && (t |= t & 32); var u = l.entangledLanes; if (u !== 0)
        for (l = l.entanglements, u &= t; 0 < u;) {
            var a = 31 - yt(u), e = 1 << a;
            t |= l[a], u &= ~e;
        } return t; }
    function ry(l, t) { switch (l) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64: return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152: return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432: return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824: return -1;
        default: return -1;
    } }
    function Co() { var l = vn; return vn <<= 1, (vn & 62914560) === 0 && (vn = 4194304), l; }
    function xf(l) { for (var t = [], u = 0; 31 > u; u++)
        t.push(l); return t; }
    function ve(l, t) { l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0); }
    function hy(l, t, u, a, e, n) { var f = l.pendingLanes; l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0; var i = l.entanglements, c = l.expirationTimes, y = l.hiddenUpdates; for (u = f & ~u; 0 < u;) {
        var g = 31 - yt(u), E = 1 << g;
        i[g] = 0, c[g] = -1;
        var m = y[g];
        if (m !== null)
            for (y[g] = null, g = 0; g < m.length; g++) {
                var r = m[g];
                r !== null && (r.lane &= -536870913);
            }
        u &= ~E;
    } a !== 0 && Ro(l, a, 0), n !== 0 && e === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(f & ~t)); }
    function Ro(l, t, u) { l.pendingLanes |= t, l.suspendedLanes &= ~t; var a = 31 - yt(t); l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | u & 261930; }
    function Ho(l, t) { var u = l.entangledLanes |= t; for (l = l.entanglements; u;) {
        var a = 31 - yt(u), e = 1 << a;
        e & t | l[a] & t && (l[a] |= t), u &= ~e;
    } }
    function qo(l, t) { var u = t & -t; return u = (u & 42) !== 0 ? 1 : Lf(u), (u & (l.suspendedLanes | t)) !== 0 ? 0 : u; }
    function Lf(l) { switch (l) {
        case 2:
            l = 1;
            break;
        case 8:
            l = 4;
            break;
        case 32:
            l = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            l = 128;
            break;
        case 268435456:
            l = 134217728;
            break;
        default: l = 0;
    } return l; }
    function Kf(l) { return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2; }
    function Yo() { var l = X.p; return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Zd(l.type)); }
    function po(l, t) { var u = X.p; try {
        return X.p = l, t();
    }
    finally {
        X.p = u;
    } }
    var tu = Math.random().toString(36).slice(2), xl = "__reactFiber$" + tu, nt = "__reactProps$" + tu, Sa = "__reactContainer$" + tu, Bo = "__reactEvents$" + tu, gy = "__reactListeners$" + tu, Sy = "__reactHandles$" + tu, Go = "__reactResources$" + tu, me = "__reactMarker$" + tu, dn = "__reactLoad$" + tu;
    function yn(l) { delete l[xl], delete l[nt], delete l[gy], delete l[Sy]; }
    function $u(l) { var t; if (t = l[xl])
        return t; for (var u = l.parentNode; u;) {
        if (t = u[Sa] || u[xl]) {
            if (u = t.alternate, t.child !== null || u !== null && u.child !== null)
                for (l = bd(l); l !== null;) {
                    if (u = l[xl])
                        return u;
                    l = bd(l);
                }
            return t;
        }
        l = u, u = l.parentNode;
    } return null; }
    function Ta(l) { if (l = l[xl] || l[Sa]) {
        var t = l.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
            return l;
    } return null; }
    function de(l) { var t = l.tag; if (t === 5 || t === 26 || t === 27 || t === 6)
        return l.stateNode; throw Error(h(33)); }
    function Ea(l) { var t = l[Go]; return t || (t = l[Go] = { hoistableStyles: new Map, hoistableScripts: new Map }), t; }
    function Gl(l) { l[me] = !0; }
    function Xo(l) { l[dn] = void 0; }
    var Qo = new Set, jo = {};
    function Wu(l, t) { ba(l, t), ba(l + "Capture", t); }
    function ba(l, t) { for (jo[l] = t, l = 0; l < t.length; l++)
        Qo.add(t[l]); }
    var Ty = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Zo = {}, Vo = {};
    function Ey(l) { return jf.call(Vo, l) ? !0 : jf.call(Zo, l) ? !1 : Ty.test(l) ? Vo[l] = !0 : (Zo[l] = !0, !1); }
    var al = !1;
    function xo() { var l = al; return al = !1, l; }
    function sn(l, t, u) { if (Ey(t))
        if (u === null)
            l.removeAttribute(t);
        else {
            switch (typeof u) {
                case "undefined":
                case "function":
                case "symbol":
                    l.removeAttribute(t);
                    return;
                case "boolean":
                    var a = t.toLowerCase().slice(0, 5);
                    if (a !== "data-" && a !== "aria-") {
                        l.removeAttribute(t);
                        return;
                    }
            }
            l.setAttribute(t, u);
        } }
    function rn(l, t, u) { if (u === null)
        l.removeAttribute(t);
    else {
        switch (typeof u) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                l.removeAttribute(t);
                return;
        }
        l.setAttribute(t, u);
    } }
    function uu(l, t, u, a) { if (a === null)
        l.removeAttribute(u);
    else {
        switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                l.removeAttribute(u);
                return;
        }
        l.setAttributeNS(t, u, a);
    } }
    function st(l) { switch (typeof l) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined": return l;
        case "object": return l;
        default: return "";
    } }
    function Lo(l) { var t = l.type; return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio"); }
    function by(l, t, u) { var a = Object.getOwnPropertyDescriptor(l.constructor.prototype, t); if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
        var e = a.get, n = a.set;
        return Object.defineProperty(l, t, { configurable: !0, get: function () { return e.call(this); }, set: function (f) { u = "" + f, n.call(this, f); } }), Object.defineProperty(l, t, { enumerable: a.enumerable }), { getValue: function () { return u; }, setValue: function (f) { u = "" + f; }, stopTracking: function () { l._valueTracker = null, delete l[t]; } };
    } }
    function Jf(l) { if (!l._valueTracker) {
        var t = Lo(l) ? "checked" : "value";
        l._valueTracker = by(l, t, "" + l[t]);
    } }
    function Ko(l) { if (!l)
        return !1; var t = l._valueTracker; if (!t)
        return !0; var u = t.getValue(), a = ""; return l && (a = Lo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== u ? (t.setValue(l), !0) : !1; }
    var zy = /[\n"\\]/g;
    function _t(l) { return l.replace(zy, function (t) { return "\\" + t.charCodeAt(0).toString(16) + " "; }); }
    function wf(l, t, u, a, e, n, f, i) { l.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? l.type = f : l.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + st(t)) : l.value !== "" + st(t) && (l.value = "" + st(t)) : f !== "submit" && f !== "reset" || l.removeAttribute("value"), t != null ? f === "number" && l.value == t ? $f(l, st(l.value)) : $f(l, st(t)) : u != null ? $f(l, st(u)) : a != null && l.removeAttribute("value"), e == null && n != null && (l.defaultChecked = !!n), e != null && (l.checked = e && typeof e != "function" && typeof e != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + st(i) : l.removeAttribute("name"); }
    function Jo(l, t, u, a, e, n, f, i) { if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || u != null) {
        if (!(n !== "submit" && n !== "reset" || t != null)) {
            Jf(l);
            return;
        }
        u = u != null ? "" + st(u) : "", t = t != null ? "" + st(t) : u, i || t === l.value || (l.value = t), l.defaultValue = t;
    } a = a ?? e, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (l.name = f), Jf(l); }
    function $f(l, t) { l.defaultValue !== "" + t && (l.defaultValue = "" + t); }
    function za(l, t, u, a) { if (l = l.options, t) {
        t = {};
        for (var e = 0; e < u.length; e++)
            t["$" + u[e]] = !0;
        for (u = 0; u < l.length; u++)
            e = t.hasOwnProperty("$" + l[u].value), l[u].selected !== e && (l[u].selected = e), e && a && (l[u].defaultSelected = !0);
    }
    else {
        for (u = "" + st(u), t = null, e = 0; e < l.length; e++) {
            if (l[e].value === u) {
                l[e].selected = !0, a && (l[e].defaultSelected = !0);
                return;
            }
            t !== null || l[e].disabled || (t = l[e]);
        }
        t !== null && (t.selected = !0);
    } }
    function wo(l, t, u) { if (t != null && (t = "" + st(t), t !== l.value && (l.value = t), u == null)) {
        l.defaultValue !== t && (l.defaultValue = t);
        return;
    } l.defaultValue = u != null ? "" + st(u) : ""; }
    function $o(l, t, u, a) { if (t == null) {
        if (a != null) {
            if (u != null)
                throw Error(h(92));
            if (el(a)) {
                if (1 < a.length)
                    throw Error(h(93));
                a = a[0];
            }
            u = a;
        }
        u == null && (u = ""), t = u;
    } u = st(t), l.defaultValue = u, a = l.textContent, a === u && a !== "" && a !== null && (l.value = a), Jf(l); }
    function _a(l, t) { if (t) {
        var u = l.firstChild;
        if (u && u === l.lastChild && u.nodeType === 3) {
            u.nodeValue = t;
            return;
        }
    } l.textContent = t; }
    var _y = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Wo(l, t, u) { var a = t.indexOf("--") === 0; u == null || typeof u == "boolean" || u === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, u) : typeof u != "number" || u === 0 || _y.has(t) ? t === "float" ? l.cssFloat = u : l[t] = ("" + u).trim() : l[t] = u + "px"; }
    function Fo(l, t, u) { if (t != null && typeof t != "object")
        throw Error(h(62)); if (l = l.style, u != null) {
        for (var a in u)
            !u.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", al = !0);
        for (var e in t)
            a = t[e], t.hasOwnProperty(e) && u[e] !== a && (Wo(l, e, a), al = !0);
    }
    else
        for (var n in t)
            t.hasOwnProperty(n) && Wo(l, n, t[n]); }
    function Wf(l) { if (l.indexOf("-") === -1)
        return !1; switch (l) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph": return !1;
        default: return !0;
    } }
    var Oy = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["maskType", "mask-type"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), Ay = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function hn(l) { return Ay.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l; }
    function Vt() { }
    var Ff = null;
    function kf(l) { return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l; }
    var Oa = null, Aa = null;
    function ko(l) { var t = Ta(l); if (t && (l = t.stateNode)) {
        var u = l[nt] || null;
        l: switch (l = t.stateNode, t.type) {
            case "input":
                if (wf(l, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name), t = u.name, u.type === "radio" && t != null) {
                    for (u = l; u.parentNode;)
                        u = u.parentNode;
                    for (u = u.querySelectorAll('input[name="' + _t("" + t) + '"][type="radio"]'), t = 0; t < u.length; t++) {
                        var a = u[t];
                        if (a !== l && a.form === l.form) {
                            var e = a[nt] || null;
                            if (!e)
                                throw Error(h(90));
                            wf(a, e.value, e.defaultValue, e.defaultValue, e.checked, e.defaultChecked, e.type, e.name);
                        }
                    }
                    for (t = 0; t < u.length; t++)
                        a = u[t], a.form === l.form && Ko(a);
                }
                break l;
            case "textarea":
                wo(l, u.value, u.defaultValue);
                break l;
            case "select": t = u.value, t != null && za(l, !!u.multiple, t, !1);
        }
    } }
    var If = !1;
    function Io(l, t, u) { if (If)
        return l(t, u); If = !0; try {
        var a = l(t);
        return a;
    }
    finally {
        if (If = !1, (Oa !== null || Aa !== null) && (gf(), Oa && (t = Oa, l = Aa, Aa = Oa = null, ko(t), l)))
            for (t = 0; t < l.length; t++)
                ko(l[t]);
    } }
    function ye(l, t) { var u = l.stateNode; if (u === null)
        return null; var a = u[nt] || null; if (a === null)
        return null; u = a[t]; l: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
            break l;
        default: l = !1;
    } if (l)
        return null; if (u && typeof u != "function")
        throw Error(h(231, t, typeof u)); return u; }
    var au = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Pf = !1;
    if (au)
        try {
            var se = {};
            Object.defineProperty(se, "passive", { get: function () { Pf = !0; } }), window.addEventListener("test", se, se), window.removeEventListener("test", se, se);
        }
        catch {
            Pf = !1;
        }
    var Tu = null, li = null, gn = null;
    function Po() { if (gn)
        return gn; var l, t = li, u = t.length, a, e = "value" in Tu ? Tu.value : Tu.textContent, n = e.length; for (l = 0; l < u && t[l] === e[l]; l++)
        ; var f = u - l; for (a = 1; a <= f && t[u - a] === e[n - a]; a++)
        ; return gn = e.slice(l, 1 < a ? 1 - a : void 0); }
    function Sn(l) { var t = l.keyCode; return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0; }
    function Tn() { return !0; }
    function l0() { return !1; }
    function tt(l) { function t(u, a, e, n, f) { this._reactName = u, this._targetInst = e, this.type = a, this.nativeEvent = n, this.target = f, this.currentTarget = null; for (var i in l)
        l.hasOwnProperty(i) && (u = l[i], this[i] = u ? u(n) : n[i]); return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Tn : l0, this.isPropagationStopped = l0, this; } return x(t.prototype, { preventDefault: function () { this.defaultPrevented = !0; var u = this.nativeEvent; u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = Tn); }, stopPropagation: function () { var u = this.nativeEvent; u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = Tn); }, persist: function () { }, isPersistent: Tn }), t; }
    var Eu = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function (l) { return l.timeStamp || Date.now(); }, defaultPrevented: 0, isTrusted: 0 }, En = tt(Eu), re = x({}, Eu, { view: 0, detail: 0 }), Ny = tt(re), ti, ui, he, bn = x({}, re, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ei, button: 0, buttons: 0, relatedTarget: function (l) { return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget; }, movementX: function (l) { return "movementX" in l ? l.movementX : (l !== he && (he && l.type === "mousemove" ? (ti = l.screenX - he.screenX, ui = l.screenY - he.screenY) : ui = ti = 0, he = l), ti); }, movementY: function (l) { return "movementY" in l ? l.movementY : ui; } }), t0 = tt(bn), Dy = x({}, bn, { dataTransfer: 0 }), My = tt(Dy), Uy = x({}, re, { relatedTarget: 0 }), ai = tt(Uy), Cy = x({}, Eu, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ry = tt(Cy), Hy = x({}, Eu, { clipboardData: function (l) { return "clipboardData" in l ? l.clipboardData : window.clipboardData; } }), qy = tt(Hy), Yy = x({}, Eu, { data: 0 }), u0 = tt(Yy), py = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, By = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, Gy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function Xy(l) { var t = this.nativeEvent; return t.getModifierState ? t.getModifierState(l) : (l = Gy[l]) ? !!t[l] : !1; }
    function ei() { return Xy; }
    var Qy = x({}, re, { key: function (l) { if (l.key) {
            var t = py[l.key] || l.key;
            if (t !== "Unidentified")
                return t;
        } return l.type === "keypress" ? (l = Sn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? By[l.keyCode] || "Unidentified" : ""; }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ei, charCode: function (l) { return l.type === "keypress" ? Sn(l) : 0; }, keyCode: function (l) { return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0; }, which: function (l) { return l.type === "keypress" ? Sn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0; } }), jy = tt(Qy), Zy = x({}, bn, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), a0 = tt(Zy), Vy = x({}, Eu, { submitter: 0 }), xy = tt(Vy), Ly = x({}, re, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ei }), Ky = tt(Ly), Jy = x({}, Eu, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), wy = tt(Jy), $y = x({}, bn, { deltaX: function (l) { return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0; }, deltaY: function (l) { return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0; }, deltaZ: 0, deltaMode: 0 }), Wy = tt($y), Fy = x({}, Eu, { newState: 0, oldState: 0, source: 0 }), ky = tt(Fy), Iy = [9, 13, 27, 32], ni = au && "CompositionEvent" in window, ge = null;
    au && "documentMode" in document && (ge = document.documentMode);
    var Py = au && "TextEvent" in window && !ge, e0 = au && (!ni || ge && 8 < ge && 11 >= ge), n0 = " ", f0 = !1;
    function i0(l, t) { switch (l) {
        case "keyup": return Iy.indexOf(t.keyCode) !== -1;
        case "keydown": return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout": return !0;
        default: return !1;
    } }
    function c0(l) { return l = l.detail, typeof l == "object" && "data" in l ? l.data : null; }
    var Na = !1;
    function ls(l, t) { switch (l) {
        case "compositionend": return c0(t);
        case "keypress": return t.which !== 32 ? null : (f0 = !0, n0);
        case "textInput": return l = t.data, l === n0 && f0 ? null : l;
        default: return null;
    } }
    function ts(l, t) { if (Na)
        return l === "compositionend" || !ni && i0(l, t) ? (l = Po(), gn = li = Tu = null, Na = !1, l) : null; switch (l) {
        case "paste": return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which);
            }
            return null;
        case "compositionend": return e0 && t.locale !== "ko" ? null : t.data;
        default: return null;
    } }
    var us = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
    function o0(l) { var t = l && l.nodeName && l.nodeName.toLowerCase(); return t === "input" ? !!us[l.type] : t === "textarea"; }
    function v0(l, t, u, a) { Oa ? Aa ? Aa.push(a) : Aa = [a] : Oa = a, t = _f(t, "onChange"), 0 < t.length && (u = new En("onChange", "change", null, u, a), l.push({ event: u, listeners: t })); }
    var Se = null, Te = null;
    function as(l) { km(l, 0); }
    function zn(l) { var t = de(l); if (Ko(t))
        return l; }
    function m0(l, t) { if (l === "change")
        return t; }
    var d0 = !1;
    if (au) {
        var fi;
        if (au) {
            var ii = "oninput" in document;
            if (!ii) {
                var y0 = document.createElement("div");
                y0.setAttribute("oninput", "return;"), ii = typeof y0.oninput == "function";
            }
            fi = ii;
        }
        else
            fi = !1;
        d0 = fi && (!document.documentMode || 9 < document.documentMode);
    }
    function s0() { Se && (Se.detachEvent("onpropertychange", r0), Te = Se = null); }
    function r0(l) { if (l.propertyName === "value" && zn(Te)) {
        var t = [];
        v0(t, Te, l, kf(l)), Io(as, t);
    } }
    function es(l, t, u) { l === "focusin" ? (s0(), Se = t, Te = u, Se.attachEvent("onpropertychange", r0)) : l === "focusout" && s0(); }
    function ns(l) { if (l === "selectionchange" || l === "keyup" || l === "keydown")
        return zn(Te); }
    function fs(l, t) { if (l === "click")
        return zn(t); }
    function is(l, t) { if (l === "input" || l === "change")
        return zn(t); }
    function cs(l, t) { return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t; }
    var rt = typeof Object.is == "function" ? Object.is : cs;
    function Ee(l, t) { if (rt(l, t))
        return !0; if (typeof l != "object" || l === null || typeof t != "object" || t === null)
        return !1; var u = Object.keys(l), a = Object.keys(t); if (u.length !== a.length)
        return !1; for (a = 0; a < u.length; a++) {
        var e = u[a];
        if (!jf.call(t, e) || !rt(l[e], t[e]))
            return !1;
    } return !0; }
    function ci(l) { if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u")
        return null; try {
        return l.activeElement || l.body;
    }
    catch {
        return l.body;
    } }
    function h0(l) { for (; l && l.firstChild;)
        l = l.firstChild; return l; }
    function g0(l, t) { var u = h0(l); l = 0; for (var a; u;) {
        if (u.nodeType === 3) {
            if (a = l + u.textContent.length, l <= t && a >= t)
                return { node: u, offset: t - l };
            l = a;
        }
        l: {
            for (; u;) {
                if (u.nextSibling) {
                    u = u.nextSibling;
                    break l;
                }
                u = u.parentNode;
            }
            u = void 0;
        }
        u = h0(u);
    } }
    function S0(l, t) { return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? S0(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1; }
    function T0(l) { l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window; for (var t = ci(l.document); t instanceof l.HTMLIFrameElement;) {
        try {
            var u = typeof t.contentWindow.location.href == "string";
        }
        catch {
            u = !1;
        }
        if (u)
            l = t.contentWindow;
        else
            break;
        t = ci(l.document);
    } return t; }
    function oi(l) { var t = l && l.nodeName && l.nodeName.toLowerCase(); return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true"); }
    var os = au && "documentMode" in document && 11 >= document.documentMode, Da = null, vi = null, be = null, mi = !1;
    function E0(l, t, u) { var a = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument; mi || Da == null || Da !== ci(a) || (a = Da, "selectionStart" in a && oi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), be && Ee(be, a) || (be = a, a = _f(vi, "onSelect"), 0 < a.length && (t = new En("onSelect", "select", null, t, u), l.push({ event: t, listeners: a }), t.target = Da))); }
    function Fu(l, t) { var u = {}; return u[l.toLowerCase()] = t.toLowerCase(), u["Webkit" + l] = "webkit" + t, u["Moz" + l] = "moz" + t, u; }
    var Ma = { animationend: Fu("Animation", "AnimationEnd"), animationiteration: Fu("Animation", "AnimationIteration"), animationstart: Fu("Animation", "AnimationStart"), transitionrun: Fu("Transition", "TransitionRun"), transitionstart: Fu("Transition", "TransitionStart"), transitioncancel: Fu("Transition", "TransitionCancel"), transitionend: Fu("Transition", "TransitionEnd") }, di = {}, b0 = {};
    au && (b0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ma.animationend.animation, delete Ma.animationiteration.animation, delete Ma.animationstart.animation), "TransitionEvent" in window || delete Ma.transitionend.transition);
    function ku(l) { if (di[l])
        return di[l]; if (!Ma[l])
        return l; var t = Ma[l], u; for (u in t)
        if (t.hasOwnProperty(u) && u in b0)
            return di[l] = t[u]; return l; }
    var z0 = ku("animationend"), _0 = ku("animationiteration"), O0 = ku("animationstart"), vs = ku("transitionrun"), ms = ku("transitionstart"), ds = ku("transitioncancel"), A0 = ku("transitionend"), N0 = new Map, yi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    yi.push("scrollEnd");
    function qt(l, t) { N0.set(l, t), Wu(t, [l]); }
    var ys = 0;
    function eu(l, t) { if (l.name != null && l.name !== "auto")
        return l.name; if (t.autoName !== null)
        return t.autoName; l = Gt.identifierPrefix; var u = ys++; return l = "_" + l + "t_" + u.toString(32) + "_", t.autoName = l; }
    function D0(l) { if (l == null || typeof l == "string")
        return l; var t = null, u = $a; if (u !== null)
        for (var a = 0; a < u.length; a++) {
            var e = l[u[a]];
            if (e != null) {
                if (e === "none")
                    return "none";
                t = t == null ? e : t + (" " + e);
            }
        } return t ?? l.default; }
    function nu(l, t) { return l = D0(l), t = D0(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t; }
    var _n = typeof reportError == "function" ? reportError : function (l) { if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", { bubbles: !0, cancelable: !0, message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l), error: l });
        if (!window.dispatchEvent(t))
            return;
    }
    else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", l);
        return;
    } console.error(l); }, Ot = [], Ua = 0, si = 0;
    function On() { for (var l = Ua, t = si = Ua = 0; t < l;) {
        var u = Ot[t];
        Ot[t++] = null;
        var a = Ot[t];
        Ot[t++] = null;
        var e = Ot[t];
        Ot[t++] = null;
        var n = Ot[t];
        if (Ot[t++] = null, a !== null && e !== null) {
            var f = a.pending;
            f === null ? e.next = e : (e.next = f.next, f.next = e), a.pending = e;
        }
        n !== 0 && M0(u, e, n);
    } }
    function An(l, t, u, a) { Ot[Ua++] = l, Ot[Ua++] = t, Ot[Ua++] = u, Ot[Ua++] = a, si |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a); }
    function ri(l, t, u, a) { return An(l, t, u, a), Nn(l); }
    function Iu(l, t) { return An(l, null, null, t), Nn(l); }
    function M0(l, t, u) { l.lanes |= u; var a = l.alternate; a !== null && (a.lanes |= u); for (var e = !1, n = l.return; n !== null;)
        n.childLanes |= u, a = n.alternate, a !== null && (a.childLanes |= u), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (e = !0)), l = n, n = n.return; return l.tag === 3 ? (n = l.stateNode, e && t !== null && (e = 31 - yt(u), l = n.hiddenUpdates, a = l[e], a === null ? l[e] = [t] : a.push(t), t.lane = u | 536870912), n) : null; }
    function Nn(l) { if (50 < xe)
        throw xe = 0, hf = null, Error(h(185)); for (var t = l.return; t !== null;)
        l = t, t = l.return; return l.tag === 3 ? l.stateNode : null; }
    var Ca = {};
    function ss(l, t, u, a) { this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null; }
    function ft(l, t, u, a) { return new ss(l, t, u, a); }
    function hi(l) { return l = l.prototype, !(!l || !l.isReactComponent); }
    function fu(l, t) { var u = l.alternate; return u === null ? (u = ft(l.tag, t, l.key, l.mode), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = t, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 1206910976, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, t = l.dependencies, u.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u; }
    function U0(l, t) { l.flags &= 1206910978; var u = l.alternate; return u === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, t = u.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), l; }
    function Dn(l, t, u, a, e, n) { var f = 0; if (a = l, typeof a == "function")
        hi(a) && (f = 1);
    else if (typeof a == "string")
        f = V1(l, u, Zt.current) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
        l: switch (a) {
            case Ht: return l = ft(31, u, t, e), l.elementType = Ht, l.lanes = n, l;
            case Dl: return Pu(u.children, e, n, t);
            case lt:
                f = 8, e |= 24;
                break;
            case Qt: return l = ft(12, u, t, e | 2), l.elementType = Qt, l.lanes = n, l;
            case B: return l = ft(13, u, t, e), l.elementType = B, l.lanes = n, l;
            case G: return l = ft(19, u, t, e), l.elementType = G, l.lanes = n, l;
            case Pt:
            case v: return l = e | 32, l = ft(30, u, t, l), l.elementType = v, l.lanes = n, l.stateNode = { autoName: null, paired: null, clones: null, ref: null }, l;
            default:
                if (typeof a == "object" && a !== null)
                    switch (a.$$typeof) {
                        case Bl:
                            f = 10;
                            break l;
                        case Ku:
                            f = 9;
                            break l;
                        case A:
                            f = 11;
                            break l;
                        case sl:
                            f = 14;
                            break l;
                        case fl:
                            f = 16, a = null;
                            break l;
                    }
                f = 29, u = Error(h(130, l === null ? "null" : typeof l, "")), a = null;
        } return t = ft(f, u, t, e), t.elementType = l, t.type = a, t.lanes = n, t; }
    function Pu(l, t, u, a) { return l = ft(7, l, a, t), l.lanes = u, l; }
    function gi(l, t, u) { return l = ft(6, l, null, t), l.lanes = u, l; }
    function C0(l) { var t = ft(18, null, null, 0); return t.stateNode = l, t; }
    function Si(l, t, u) { return t = ft(4, l.children !== null ? l.children : [], l.key, t), t.lanes = u, t.stateNode = { containerInfo: l.containerInfo, pendingChildren: null, implementation: l.implementation }, t; }
    var R0 = new WeakMap;
    function At(l, t) { if (typeof l == "object" && l !== null) {
        var u = R0.get(l);
        return u !== void 0 ? u : (t = { value: l, source: t, stack: Ao(t) }, R0.set(l, t), t);
    } return { value: l, source: t, stack: Ao(t) }; }
    var Ra = [], Ha = 0, Mn = null, ze = 0, Nt = [], Dt = 0, bu = null, xt = 1, Lt = "";
    function iu(l, t) { Ra[Ha++] = ze, Ra[Ha++] = Mn, Mn = l, ze = t; }
    function H0(l, t, u) { Nt[Dt++] = xt, Nt[Dt++] = Lt, Nt[Dt++] = bu, bu = l; var a = xt; l = Lt; var e = 32 - yt(a) - 1; a &= ~(1 << e), u += 1; var n = 32 - yt(t) + e; if (30 < n) {
        var f = e - e % 5;
        n = (a & (1 << f) - 1).toString(32), a >>= f, e -= f, xt = 1 << 32 - yt(t) + e | u << e | a, Lt = n + l;
    }
    else
        xt = 1 << n | u << e | a, Lt = l; }
    function Un(l) { l.return !== null && (iu(l, 1), H0(l, 1, 0)); }
    function Ti(l) { for (; l === Mn;)
        Mn = Ra[--Ha], Ra[Ha] = null, ze = Ra[--Ha], Ra[Ha] = null; for (; l === bu;)
        bu = Nt[--Dt], Nt[Dt] = null, Lt = Nt[--Dt], Nt[Dt] = null, xt = Nt[--Dt], Nt[Dt] = null; }
    function q0(l, t) { Nt[Dt++] = xt, Nt[Dt++] = Lt, Nt[Dt++] = bu, xt = t.id, Lt = t.overflow, bu = l; }
    var Xl = null, gl = null, J = !1, zu = null, Mt = !1, Ei = Error(h(519));
    function _u(l) { var t = Error(h(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")); throw _e(At(t, l)), Ei; }
    function Y0(l) { var t = l.stateNode, u = l.type, a = l.memoizedProps; switch (t[xl] = l, t[nt] = a, u) {
        case "dialog":
            $("cancel", t), $("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            $("load", t);
            break;
        case "video":
        case "audio":
            for (u = 0; u < Ke.length; u++)
                $(Ke[u], t);
            break;
        case "source":
            $("error", t);
            break;
        case "img":
        case "image":
        case "link":
            $("error", t), $("load", t);
            break;
        case "details":
            $("toggle", t);
            break;
        case "input":
            $("invalid", t), Jo(t, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0);
            break;
        case "select":
            $("invalid", t);
            break;
        case "textarea": $("invalid", t), $o(t, a.value, a.defaultValue, a.children);
    } u = a.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || t.textContent === "" + u || a.suppressHydrationWarning === !0 || td(t.textContent, u) ? (a.popover != null && ($("beforetoggle", t), $("toggle", t)), a.onScroll != null && $("scroll", t), a.onScrollEnd != null && $("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || _u(l, !0); }
    function Cn(l) { for (Xl = l.return; Xl;)
        switch (Xl.tag) {
            case 5:
            case 31:
            case 13:
                Mt = !1;
                return;
            case 27:
            case 3:
                Mt = !0;
                return;
            default: Xl = Xl.return;
        } }
    function qa(l) { if (l !== Xl)
        return !1; if (!J)
        return Cn(l), J = !0, !1; var t = l.tag, u; if ((u = t !== 3 && t !== 27) && ((u = t === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || Fc(l.type, l.memoizedProps)), u = !u), u && gl && _u(l), Cn(l), t === 13) {
        if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l)
            throw Error(h(317));
        gl = Ed(l);
    }
    else if (t === 31) {
        if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l)
            throw Error(h(317));
        gl = Ed(l);
    }
    else
        t === 27 ? (t = gl, Qu(l.type) ? (l = no, no = null, gl = l) : gl = t) : gl = Xl ? Ct(l.stateNode.nextSibling) : null; return !0; }
    function la() { gl = Xl = null, J = !1; }
    function bi() { var l = zu; return l !== null && (ot === null ? ot = l : ot.push.apply(ot, l), zu = null), l; }
    function _e(l) { zu === null ? zu = [l] : zu.push(l); }
    var zi = jt(null), ta = null, cu = null;
    function Ou(l, t, u) { hl(zi, t._currentValue), t._currentValue = u; }
    function ou(l) { l._currentValue = zi.current, Vl(zi); }
    function Rn(l, t, u) { for (; l !== null;) {
        var a = l.alternate;
        if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === u)
            break;
        l = l.return;
    } }
    function _i(l, t, u, a) { var e = l.child; for (e !== null && (e.return = l); e !== null;) {
        var n = e.dependencies;
        if (n !== null) {
            var f = e.child;
            n = n.firstContext;
            l: for (; n !== null;) {
                var i = n;
                n = e;
                for (var c = 0; c < t.length; c++)
                    if (i.context === t[c]) {
                        n.lanes |= u, i = n.alternate, i !== null && (i.lanes |= u), Rn(n.return, u, l), a || (f = null);
                        break l;
                    }
                n = i.next;
            }
        }
        else if (e.tag === 18) {
            if (f = e.return, f === null)
                throw Error(h(341));
            f.lanes |= u, n = f.alternate, n !== null && (n.lanes |= u), Rn(f, u, l), f = null;
        }
        else
            e.tag === 13 && e.memoizedState !== null && e.memoizedState.dehydrated === null ? (e.lanes |= u, f = e.alternate, f !== null && (f.lanes |= u), Rn(e.return, u, l), f = e.child, f = f !== null ? f.sibling : null) : f = e.child;
        if (f !== null)
            f.return = e;
        else
            for (f = e; f !== null;) {
                if (f === l) {
                    f = null;
                    break;
                }
                if (e = f.sibling, e !== null) {
                    e.return = f.return, f = e;
                    break;
                }
                f = f.return;
            }
        e = f;
    } }
    function ua(l, t, u, a) { l = null; for (var e = t, n = !1; e !== null;) {
        if (!n) {
            if ((e.flags & 524288) !== 0)
                n = !0;
            else if ((e.flags & 262144) !== 0)
                break;
        }
        if (e.tag === 10) {
            var f = e.alternate;
            if (f === null)
                throw Error(h(387));
            if (f = f.memoizedProps, f !== null) {
                var i = e.type;
                rt(e.pendingProps.value, f.value) || (l !== null ? l.push(i) : l = [i]);
            }
        }
        else if (e === an.current) {
            if (f = e.alternate, f === null)
                throw Error(h(387));
            f.memoizedState.memoizedState !== e.memoizedState.memoizedState && (l !== null ? l.push(ee) : l = [ee]);
        }
        e = e.return;
    } return l !== null && _i(t, l, u, a), t.flags |= 262144, l !== null; }
    function Hn(l) { for (l = l.firstContext; l !== null;) {
        if (!rt(l.context._currentValue, l.memoizedValue))
            return !0;
        l = l.next;
    } return !1; }
    function aa(l) { ta = l, cu = null, l = l.dependencies, l !== null && (l.firstContext = null); }
    function Ll(l) { return p0(ta, l); }
    function qn(l, t) { return ta === null && aa(l), p0(l, t); }
    function p0(l, t) { var u = t._currentValue; if (t = { context: t, memoizedValue: u, next: null }, cu === null) {
        if (l === null)
            throw Error(h(308));
        cu = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    }
    else
        cu = cu.next = t; return u; }
    var rs = typeof AbortController < "u" ? AbortController : function () { var l = [], t = this.signal = { aborted: !1, addEventListener: function (u, a) { l.push(a); } }; this.abort = function () { t.aborted = !0, l.forEach(function (u) { return u(); }); }; }, hs = O.unstable_scheduleCallback, gs = O.unstable_NormalPriority, Ul = { $$typeof: Bl, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function Oi() { return { controller: new rs, data: new Map, refCount: 0 }; }
    function Oe(l) { l.refCount--, l.refCount === 0 && hs(gs, function () { l.controller.abort(); }); }
    function B0(l, t) { if ((l.pendingLanes & 4194048) !== 0) {
        var u = l.transitionTypes;
        for (u === null && (u = l.transitionTypes = []), l = 0; l < t.length; l++) {
            var a = t[l];
            u.indexOf(a) === -1 && u.push(a);
        }
    } }
    var Ae = null;
    function Ss(l) { var t = l.transitionTypes; return l.transitionTypes = null, t; }
    var Ne = null, Ai = 0, ea = 0, Ya = null;
    function Ts(l, t) { if (Ne === null) {
        var u = Ne = [];
        Ai = 0, ea = Zc(), Ya = { status: "pending", value: void 0, then: function (a) { u.push(a); } };
    } return Ai++, t.then(G0, G0), t; }
    function G0() { if (--Ai === 0 && (Ae = null, Ne !== null)) {
        Ya !== null && (Ya.status = "fulfilled");
        var l = Ne;
        Ne = null, ea = 0, Ya = null;
        for (var t = 0; t < l.length; t++)
            (0, l[t])();
    } }
    function Es(l, t) { var u = [], a = { status: "pending", value: null, reason: null, then: function (e) { u.push(e); } }; return l.then(function () { a.status = "fulfilled", a.value = t; for (var e = 0; e < u.length; e++)
        (0, u[e])(t); }, function (e) { for (a.status = "rejected", a.reason = e, e = 0; e < u.length; e++)
        (0, u[e])(void 0); }), a; }
    var X0 = M.S;
    M.S = function (l, t) { if (Cm = mt(), typeof t == "object" && t !== null && typeof t.then == "function" && Ts(l, t), Ae !== null)
        for (var u = Ia; u !== null;)
            B0(u, Ae), u = u.next; if (u = l.types, u !== null) {
        for (var a = Ia; a !== null;)
            B0(a, u), a = a.next;
        if (ea !== 0) {
            a = Ae, a === null && (a = Ae = []);
            for (var e = 0; e < u.length; e++) {
                var n = u[e];
                a.indexOf(n) === -1 && a.push(n);
            }
        }
    } X0 !== null && X0(l, t); };
    var na = jt(null);
    function Ni() { var l = na.current; return l !== null ? l : rl.pooledCache; }
    function Yn(l, t) { t === null ? hl(na, na.current) : hl(na, t.pool); }
    function Q0() { var l = Ni(); return l === null ? null : { parent: Ul._currentValue, pool: l }; }
    var pa = Error(h(460)), Di = Error(h(474)), pn = Error(h(542)), Bn = { then: function () { } };
    function j0(l) { return l = l.status, l === "fulfilled" || l === "rejected"; }
    function Z0(l, t, u) { switch (u = l[u], u === void 0 ? l.push(t) : u !== t && (t.then(Vt, Vt), t = u), t.status) {
        case "fulfilled": return t.value;
        case "rejected": throw l = t.reason, x0(l), l === void 0 && !("reason" in t) ? Error(h(600)) : l;
        default:
            if (typeof t.status == "string")
                t.then(Vt, Vt);
            else {
                if (l = rl, l !== null && 100 < l.shellSuspendCounter)
                    throw Error(h(482));
                l = t, l.status = "pending", l.then(function (a) { if (t.status === "pending") {
                    var e = t;
                    e.status = "fulfilled", e.value = a;
                } }, function (a) { if (t.status === "pending") {
                    var e = t;
                    e.status = "rejected", e.reason = a;
                } });
            }
            switch (t.status) {
                case "fulfilled": return t.value;
                case "rejected": throw l = t.reason, x0(l), l;
            }
            throw ia = t, pa;
    } }
    function fa(l) { try {
        var t = l._init;
        return t(l._payload);
    }
    catch (u) {
        throw u !== null && typeof u == "object" && typeof u.then == "function" ? (ia = u, pa) : u;
    } }
    var ia = null;
    function V0() { if (ia === null)
        throw Error(h(459)); var l = ia; return ia = null, l; }
    function x0(l) { if (l === pa || l === pn)
        throw Error(h(483)); }
    var Ba = null, De = 0;
    function Gn(l) { var t = De; return De += 1, Ba === null && (Ba = []), Z0(Ba, l, t); }
    function Au(l, t) { t = t.props.ref, l.ref = t !== void 0 ? t : null; }
    function Xn(l, t) { throw t.$$typeof === P ? Error(h(525)) : (l = Object.prototype.toString.call(t), Error(h(31, l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l))); }
    function L0(l) { function t(d, o) { if (l) {
        var s = d.deletions;
        s === null ? (d.deletions = [o], d.flags |= 16) : s.push(o);
    } } function u(d, o) { if (!l)
        return null; for (; o !== null;)
        t(d, o), o = o.sibling; return null; } function a(d) { for (var o = new Map; d !== null;)
        d.key === null ? o.set(d.index, d) : o.set(d.key, d), d = d.sibling; return o; } function e(d, o) { return d = fu(d, o), d.index = 0, d.sibling = null, d; } function n(d, o, s) { return d.index = s, l ? (s = d.alternate, s !== null ? (s = s.index, s < o ? (d.flags |= 2, o) : s) : (d.flags |= 134217730, o)) : (d.flags |= 1048576, o); } function f(d) { return l && d.alternate === null && (d.flags |= 134217730), d; } function i(d, o, s, T) { return o === null || o.tag !== 6 ? (o = gi(s, d.mode, T), o.return = d, o) : (o = e(o, s), o.return = d, o); } function c(d, o, s, T) { var N = s.type; return N === Dl ? (d = g(d, o, s.props.children, T, s.key), Au(d, s), d) : o !== null && (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === fl && fa(N) === o.type) ? (o = e(o, s.props), Au(o, s), o.return = d, o) : (o = Dn(s.type, s.key, s.props, null, d.mode, T), Au(o, s), o.return = d, o); } function y(d, o, s, T) { return o === null || o.tag !== 4 || o.stateNode.containerInfo !== s.containerInfo || o.stateNode.implementation !== s.implementation ? (o = Si(s, d.mode, T), o.return = d, o) : (o = e(o, s.children || []), o.return = d, o); } function g(d, o, s, T, N) { return o === null || o.tag !== 7 ? (o = Pu(s, d.mode, T, N), o.return = d, o) : (o = e(o, s), o.return = d, o); } function E(d, o, s) { if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = gi("" + o, d.mode, s), o.return = d, o; if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
            case R: return s = Dn(o.type, o.key, o.props, null, d.mode, s), Au(s, o), s.return = d, s;
            case I: return o = Si(o, d.mode, s), o.return = d, o;
            case fl: return o = fa(o), E(d, o, s);
        }
        if (el(o) || q(o))
            return o = Pu(o, d.mode, s, null), o.return = d, o;
        if (typeof o.then == "function")
            return E(d, Gn(o), s);
        if (o.$$typeof === Bl)
            return E(d, qn(d, o), s);
        Xn(d, o);
    } return null; } function m(d, o, s, T) { var N = o !== null ? o.key : null; if (typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint")
        return N !== null ? null : i(d, o, "" + s, T); if (typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
            case R: return s.key === N ? c(d, o, s, T) : null;
            case I: return s.key === N ? y(d, o, s, T) : null;
            case fl: return s = fa(s), m(d, o, s, T);
        }
        if (el(s) || q(s))
            return N !== null ? null : g(d, o, s, T, null);
        if (typeof s.then == "function")
            return m(d, o, Gn(s), T);
        if (s.$$typeof === Bl)
            return m(d, o, qn(d, s), T);
        Xn(d, s);
    } return null; } function r(d, o, s, T, N) { if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return d = d.get(s) || null, i(o, d, "" + T, N); if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
            case R: return d = d.get(T.key === null ? s : T.key) || null, c(o, d, T, N);
            case I: return d = d.get(T.key === null ? s : T.key) || null, y(o, d, T, N);
            case fl: return T = fa(T), r(d, o, s, T, N);
        }
        if (el(T) || q(T))
            return d = d.get(s) || null, g(o, d, T, N, null);
        if (typeof T.then == "function")
            return r(d, o, s, Gn(T), N);
        if (T.$$typeof === Bl)
            return r(d, o, s, qn(o, T), N);
        Xn(o, T);
    } return null; } function z(d, o, s, T) { for (var N = null, F = null, C = o, p = o = 0, Hl = null; C !== null && p < s.length; p++) {
        C.index > p ? (Hl = C, C = null) : Hl = C.sibling;
        var ll = m(d, C, s[p], T);
        if (ll === null) {
            C === null && (C = Hl);
            break;
        }
        l && C && ll.alternate === null && t(d, C), o = n(ll, o, p), F === null ? N = ll : F.sibling = ll, F = ll, C = Hl;
    } if (p === s.length)
        return u(d, C), J && iu(d, p), N; if (C === null) {
        for (; p < s.length; p++)
            C = E(d, s[p], T), C !== null && (o = n(C, o, p), F === null ? N = C : F.sibling = C, F = C);
        return J && iu(d, p), N;
    } for (C = a(C); p < s.length; p++)
        Hl = r(C, d, p, s[p], T), Hl !== null && (l && (ll = Hl.alternate, ll !== null && C.delete(ll.key === null ? p : ll.key)), o = n(Hl, o, p), F === null ? N = Hl : F.sibling = Hl, F = Hl); return l && C.forEach(function (Lu) { return t(d, Lu); }), J && iu(d, p), N; } function D(d, o, s, T) { if (s == null)
        throw Error(h(151)); for (var N = null, F = null, C = o, p = o = 0, Hl = null, ll = s.next(); C !== null && !ll.done; p++, ll = s.next()) {
        C.index > p ? (Hl = C, C = null) : Hl = C.sibling;
        var Lu = m(d, C, ll.value, T);
        if (Lu === null) {
            C === null && (C = Hl);
            break;
        }
        l && C && Lu.alternate === null && t(d, C), o = n(Lu, o, p), F === null ? N = Lu : F.sibling = Lu, F = Lu, C = Hl;
    } if (ll.done)
        return u(d, C), J && iu(d, p), N; if (C === null) {
        for (; !ll.done; p++, ll = s.next())
            ll = E(d, ll.value, T), ll !== null && (o = n(ll, o, p), F === null ? N = ll : F.sibling = ll, F = ll);
        return J && iu(d, p), N;
    } for (C = a(C); !ll.done; p++, ll = s.next())
        ll = r(C, d, p, ll.value, T), ll !== null && (l && (Hl = ll.alternate, Hl !== null && C.delete(Hl.key === null ? p : Hl.key)), o = n(ll, o, p), F === null ? N = ll : F.sibling = ll, F = ll); return l && C.forEach(function (lr) { return t(d, lr); }), J && iu(d, p), N; } function V(d, o, s, T) { if (typeof s == "object" && s !== null && s.type === Dl && s.key === null && s.props.ref === void 0 && (s = s.props.children), typeof s == "object" && s !== null) {
        switch (s.$$typeof) {
            case R:
                l: {
                    for (var N = s.key; o !== null;) {
                        if (o.key === N) {
                            if (N = s.type, N === Dl) {
                                if (o.tag === 7) {
                                    u(d, o.sibling), T = e(o, s.props.children), Au(T, s), T.return = d, d = T;
                                    break l;
                                }
                            }
                            else if (o.elementType === N || typeof N == "object" && N !== null && N.$$typeof === fl && fa(N) === o.type) {
                                u(d, o.sibling), T = e(o, s.props), Au(T, s), T.return = d, d = T;
                                break l;
                            }
                            u(d, o);
                            break;
                        }
                        else
                            t(d, o);
                        o = o.sibling;
                    }
                    s.type === Dl ? (T = Pu(s.props.children, d.mode, T, s.key), Au(T, s), T.return = d, d = T) : (T = Dn(s.type, s.key, s.props, null, d.mode, T), Au(T, s), T.return = d, d = T);
                }
                return f(d);
            case I:
                l: {
                    for (N = s.key; o !== null;) {
                        if (o.key === N)
                            if (o.tag === 4 && o.stateNode.containerInfo === s.containerInfo && o.stateNode.implementation === s.implementation) {
                                u(d, o.sibling), T = e(o, s.children || []), T.return = d, d = T;
                                break l;
                            }
                            else {
                                u(d, o);
                                break;
                            }
                        else
                            t(d, o);
                        o = o.sibling;
                    }
                    T = Si(s, d.mode, T), T.return = d, d = T;
                }
                return f(d);
            case fl: return s = fa(s), V(d, o, s, T);
        }
        if (el(s))
            return z(d, o, s, T);
        if (q(s)) {
            if (N = q(s), typeof N != "function")
                throw Error(h(150));
            return s = N.call(s), D(d, o, s, T);
        }
        if (typeof s.then == "function")
            return V(d, o, Gn(s), T);
        if (s.$$typeof === Bl)
            return V(d, o, qn(d, s), T);
        Xn(d, s);
    } return typeof s == "string" && s !== "" || typeof s == "number" || typeof s == "bigint" ? (s = "" + s, o !== null && o.tag === 6 ? (u(d, o.sibling), T = e(o, s), T.return = d, d = T) : (u(d, o), T = gi(s, d.mode, T), T.return = d, d = T), f(d)) : u(d, o); } return function (d, o, s, T) { try {
        De = 0;
        var N = V(d, o, s, T);
        return Ba = null, N;
    }
    catch (C) {
        if (C === pa || C === pn)
            throw C;
        var F = ft(29, C, null, d.mode);
        return F.lanes = T, F.return = d, F;
    } }; }
    var ca = L0(!0), K0 = L0(!1), Nu = !1;
    function Mi(l) { l.updateQueue = { baseState: l.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null }; }
    function Ui(l, t) { l = l.updateQueue, t.updateQueue === l && (t.updateQueue = { baseState: l.baseState, firstBaseUpdate: l.firstBaseUpdate, lastBaseUpdate: l.lastBaseUpdate, shared: l.shared, callbacks: null }); }
    function Du(l) { return { lane: l, tag: 0, payload: null, callback: null, next: null }; }
    function Mu(l, t, u) { var a = l.updateQueue; if (a === null)
        return null; if (a = a.shared, (nl & 2) !== 0) {
        var e = a.pending;
        return e === null ? t.next = t : (t.next = e.next, e.next = t), a.pending = t, t = Nn(l), M0(l, null, u), t;
    } return An(l, a, t, u), Nn(l); }
    function Me(l, t, u) { if (t = t.updateQueue, t !== null && (t = t.shared, (u & 4194048) !== 0)) {
        var a = t.lanes;
        a &= l.pendingLanes, u |= a, t.lanes = u, Ho(l, u);
    } }
    function Ci(l, t) { var u = l.updateQueue, a = l.alternate; if (a !== null && (a = a.updateQueue, u === a)) {
        var e = null, n = null;
        if (u = u.firstBaseUpdate, u !== null) {
            do {
                var f = { lane: u.lane, tag: u.tag, payload: u.payload, callback: null, next: null };
                n === null ? e = n = f : n = n.next = f, u = u.next;
            } while (u !== null);
            n === null ? e = n = t : n = n.next = t;
        }
        else
            e = n = t;
        u = { baseState: a.baseState, firstBaseUpdate: e, lastBaseUpdate: n, shared: a.shared, callbacks: a.callbacks }, l.updateQueue = u;
        return;
    } l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = t : l.next = t, u.lastBaseUpdate = t; }
    var Ri = !1;
    function Ue() { if (Ri) {
        var l = Ya;
        if (l !== null)
            throw l;
    } }
    function Ce(l, t, u, a) { Ri = !1; var e = l.updateQueue; Nu = !1; var n = e.firstBaseUpdate, f = e.lastBaseUpdate, i = e.shared.pending; if (i !== null) {
        e.shared.pending = null;
        var c = i, y = c.next;
        c.next = null, f === null ? n = y : f.next = y, f = c;
        var g = l.alternate;
        g !== null && (g = g.updateQueue, i = g.lastBaseUpdate, i !== f && (i === null ? g.firstBaseUpdate = y : i.next = y, g.lastBaseUpdate = c));
    } if (n !== null) {
        var E = e.baseState;
        f = 0, g = y = c = null, i = n;
        do {
            var m = i.lane & -536870913, r = m !== i.lane;
            if (r ? (W & m) === m : (a & m) === m) {
                m !== 0 && m === ea && (Ri = !0), g !== null && (g = g.next = { lane: 0, tag: i.tag, payload: i.payload, callback: null, next: null });
                l: {
                    var z = l, D = i;
                    m = t;
                    var V = u;
                    switch (D.tag) {
                        case 1:
                            if (z = D.payload, typeof z == "function") {
                                E = z.call(V, E, m);
                                break l;
                            }
                            E = z;
                            break l;
                        case 3: z.flags = z.flags & -65537 | 128;
                        case 0:
                            if (z = D.payload, m = typeof z == "function" ? z.call(V, E, m) : z, m == null)
                                break l;
                            E = x({}, E, m);
                            break l;
                        case 2: Nu = !0;
                    }
                }
                m = i.callback, m !== null && (l.flags |= 64, r && (l.flags |= 8192), r = e.callbacks, r === null ? e.callbacks = [m] : r.push(m));
            }
            else
                r = { lane: m, tag: i.tag, payload: i.payload, callback: i.callback, next: null }, g === null ? (y = g = r, c = E) : g = g.next = r, f |= m;
            if (i = i.next, i === null) {
                if (i = e.shared.pending, i === null)
                    break;
                r = i, i = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
            }
        } while (!0);
        g === null && (c = E), e.baseState = c, e.firstBaseUpdate = y, e.lastBaseUpdate = g, n === null && (e.shared.lanes = 0), pu |= f, l.lanes = f, l.memoizedState = E;
    } }
    function J0(l, t) { if (typeof l != "function")
        throw Error(h(191, l)); l.call(t); }
    function w0(l, t) { var u = l.callbacks; if (u !== null)
        for (l.callbacks = null, l = 0; l < u.length; l++)
            J0(u[l], t); }
    var Uu = jt(null), Qn = jt(0);
    function $0(l, t) { l = su, hl(Qn, l), hl(Uu, t), su = l | t.baseLanes; }
    function Hi() { hl(Qn, su), hl(Uu, Uu.current); }
    function qi() { su = Qn.current, Vl(Uu), Vl(Qn); }
    var Kl = jt(null), kl = null;
    function Cu(l) { var t = l.alternate; hl(Jl, Jl.current & 1), hl(Kl, l), kl === null && (t === null || Uu.current !== null || t.memoizedState !== null) && (kl = l); }
    function Yi(l) { hl(Jl, Jl.current), hl(Kl, l), kl === null && (kl = l); }
    function W0(l) { l.tag === 22 ? (hl(Jl, Jl.current), hl(Kl, l), kl === null && (kl = l)) : Ru(); }
    function Ru() { hl(Jl, Jl.current), hl(Kl, Kl.current); }
    function ht(l) { Vl(Kl), kl === l && (kl = null), Vl(Jl); }
    var Jl = jt(0);
    function Re(l, t) { hl(Kl, Kl.current), hl(Jl, t); }
    function pi(l) { Vl(Jl), Vl(Kl), kl === l && (kl = null); }
    function jn(l) { for (var t = l; t !== null;) {
        if (t.tag === 13) {
            var u = t.memoizedState;
            if (u !== null && (u = u.dehydrated, u === null || ao(u) || eo(u)))
                return t;
        }
        else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
            if ((t.flags & 128) !== 0)
                return t;
        }
        else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue;
        }
        if (t === l)
            break;
        for (; t.sibling === null;) {
            if (t.return === null || t.return === l)
                return null;
            t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
    } return null; }
    var vu = 0, Z = null, yl = null, Cl = null, Zn = !1, Ga = !1, oa = !1, Vn = 0, He = 0, Xa = null, bs = 0;
    function Al() { throw Error(h(321)); }
    function Bi(l, t) { if (t === null)
        return !1; for (var u = 0; u < t.length && u < l.length; u++)
        if (!rt(l[u], t[u]))
            return !1; return !0; }
    function Gi(l, t, u, a, e, n) { return vu = n, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, M.H = l === null || l.memoizedState === null ? Hv : qv, oa = !1, n = u(a, e), oa = !1, Ga && (n = k0(t, u, a, e)), F0(l), n; }
    function F0(l) { M.H = Wn; var t = yl !== null && yl.next !== null; if (vu = 0, Cl = yl = Z = null, Zn = !1, He = 0, Xa = null, t)
        throw Error(h(300)); l === null || Rl || (l = l.dependencies, l !== null && Hn(l) && (Rl = !0)); }
    function k0(l, t, u, a) { Z = l; var e = 0; do {
        if (Ga && (Xa = null), He = 0, Ga = !1, 25 <= e)
            throw Error(h(301));
        if (e += 1, Cl = yl = null, l.updateQueue != null) {
            var n = l.updateQueue;
            n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
        }
        M.H = Us, n = t(u, a);
    } while (Ga); return n; }
    function zs() { var l = M.H, t = l.useState()[0]; return t = typeof t.then == "function" ? qe(t) : t, l = l.useState()[0], (yl !== null ? yl.memoizedState : null) !== l && (Z.flags |= 1024), t; }
    function Xi() { var l = Vn !== 0; return Vn = 0, l; }
    function Qi(l, t, u) { t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~u; }
    function ji(l) { if (Zn) {
        for (l = l.memoizedState; l !== null;) {
            var t = l.queue;
            t !== null && (t.pending = null), l = l.next;
        }
        Zn = !1;
    } vu = 0, Cl = yl = Z = null, Ga = !1, He = Vn = 0, Xa = null; }
    function ut() { var l = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null }; return Cl === null ? Z.memoizedState = Cl = l : Cl = Cl.next = l, Cl; }
    function Ml() { if (yl === null) {
        var l = Z.alternate;
        l = l !== null ? l.memoizedState : null;
    }
    else
        l = yl.next; var t = Cl === null ? Z.memoizedState : Cl.next; if (t !== null)
        Cl = t, yl = l;
    else {
        if (l === null)
            throw Z.alternate === null ? Error(h(467)) : Error(h(310));
        yl = l, l = { memoizedState: yl.memoizedState, baseState: yl.baseState, baseQueue: yl.baseQueue, queue: yl.queue, next: null }, Cl === null ? Z.memoizedState = Cl = l : Cl = Cl.next = l;
    } return Cl; }
    function xn() { return { lastEffect: null, events: null, stores: null, memoCache: null }; }
    function qe(l) { var t = He; return He += 1, Xa === null && (Xa = []), l = Z0(Xa, l, t), t = Z, (Cl === null ? t.memoizedState : Cl.next) === null && (t = t.alternate, M.H = t === null || t.memoizedState === null ? Hv : qv), l; }
    function Ln(l) { if (l !== null && typeof l == "object") {
        if (typeof l.then == "function")
            return qe(l);
        if (l.$$typeof === b)
            return;
        if (l.$$typeof === Bl)
            return Ll(l);
    } throw Error(h(438, String(l))); }
    function Zi(l) { var t = null, u = Z.updateQueue; if (u !== null && (t = u.memoCache), t == null) {
        var a = Z.alternate;
        a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = { data: a.data.map(function (e) { return e.slice(); }), index: 0 })));
    } if (t == null && (t = { data: [], index: 0 }), u === null && (u = xn(), Z.updateQueue = u), u.memoCache = t, u = t.data[t.index], u === void 0)
        for (u = t.data[t.index] = Array(l), a = 0; a < l; a++)
            u[a] = Ju; return t.index++, u; }
    function mu(l, t) { return typeof t == "function" ? t(l) : t; }
    function Kn(l) { var t = Ml(); return Vi(t, yl, l); }
    function Vi(l, t, u) { var a = l.queue; if (a === null)
        throw Error(h(311)); a.lastRenderedReducer = u; var e = l.baseQueue, n = a.pending; if (n !== null) {
        if (e !== null) {
            var f = e.next;
            e.next = n.next, n.next = f;
        }
        t.baseQueue = e = n, a.pending = null;
    } if (n = l.baseState, e === null)
        l.memoizedState = n;
    else {
        t = e.next;
        var i = f = null, c = null, y = t, g = !1;
        do {
            var E = y.lane & -536870913;
            if (E !== y.lane ? (W & E) === E : (vu & E) === E) {
                var m = y.revertLane;
                if (m === 0)
                    c !== null && (c = c.next = { lane: 0, revertLane: 0, gesture: null, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }), E === ea && (g = !0);
                else if ((vu & m) === m) {
                    y = y.next, m === ea && (g = !0);
                    continue;
                }
                else
                    E = { lane: 0, revertLane: y.revertLane, gesture: null, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }, c === null ? (i = c = E, f = n) : c = c.next = E, Z.lanes |= m, pu |= m;
                E = y.action, oa && u(n, E), n = y.hasEagerState ? y.eagerState : u(n, E);
            }
            else
                m = { lane: E, revertLane: y.revertLane, gesture: y.gesture, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }, c === null ? (i = c = m, f = n) : c = c.next = m, Z.lanes |= E, pu |= E;
            y = y.next;
        } while (y !== null && y !== t);
        if (c === null ? f = n : c.next = i, !rt(n, l.memoizedState) && (Rl = !0, g && (u = Ya, u !== null)))
            throw u;
        l.memoizedState = n, l.baseState = f, l.baseQueue = c, a.lastRenderedState = n;
    } return e === null && (a.lanes = 0), [l.memoizedState, a.dispatch]; }
    function xi(l) { var t = Ml(), u = t.queue; if (u === null)
        throw Error(h(311)); u.lastRenderedReducer = l; var a = u.dispatch, e = u.pending, n = t.memoizedState; if (e !== null) {
        u.pending = null;
        var f = e = e.next;
        do
            n = l(n, f.action), f = f.next;
        while (f !== e);
        rt(n, t.memoizedState) || (Rl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), u.lastRenderedState = n;
    } return [n, a]; }
    function I0(l, t, u) { var a = Z, e = Ml(), n = J; if (n) {
        if (u === void 0)
            throw Error(h(407));
        u = u();
    }
    else
        u = t(); var f = !rt((yl || e).memoizedState, u); if (f && (e.memoizedState = u, Rl = !0), e = e.queue, Ji(tv.bind(null, a, e, l), [l]), l = e.getSnapshot !== t || f || Cl !== null && (Cl.memoizedState.tag & 1) !== 0, Qa(l ? 9 : 8, { destroy: void 0 }, lv.bind(null, a, e, u, t), null), l) {
        if (a.flags |= 2048, rl === null)
            throw Error(h(349));
        n || (vu & 127) !== 0 || P0(a, t, u);
    } return u; }
    function P0(l, t, u) { l.flags |= 16384, l = { getSnapshot: t, value: u }, t = Z.updateQueue, t === null ? (t = xn(), Z.updateQueue = t, t.stores = [l]) : (u = t.stores, u === null ? t.stores = [l] : u.push(l)); }
    function lv(l, t, u, a) { t.value = u, t.getSnapshot = a, uv(t) && av(l); }
    function tv(l, t, u) { return u(function () { uv(t) && av(l); }); }
    function uv(l) { var t = l.getSnapshot; l = l.value; try {
        var u = t();
        return !rt(l, u);
    }
    catch {
        return !0;
    } }
    function av(l) { var t = Iu(l, 2); t !== null && vt(t, l, 2); }
    function Li(l) { var t = ut(); if (typeof l == "function") {
        var u = l;
        if (l = u(), oa) {
            Su(!0);
            try {
                u();
            }
            finally {
                Su(!1);
            }
        }
    } return t.memoizedState = t.baseState = l, t.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: mu, lastRenderedState: l }, t; }
    function ev(l, t, u, a) { return l.baseState = u, Vi(l, yl, typeof a == "function" ? a : mu); }
    function _s(l, t, u, a, e) { if ($n(l))
        throw Error(h(485)); if (l = t.action, l !== null) {
        var n = { payload: e, action: l, next: null, isTransition: !0, status: "pending", value: null, reason: null, listeners: [], then: function (f) { n.listeners.push(f); } };
        M.T !== null ? u(!0) : n.isTransition = !1, a(n), u = t.pending, u === null ? (n.next = t.pending = n, nv(t, n)) : (n.next = u.next, t.pending = u.next = n);
    } }
    function nv(l, t) { var u = t.action, a = t.payload, e = l.state; if (t.isTransition) {
        var n = M.T, f = {};
        f.types = n !== null ? n.types : null, M.T = f;
        try {
            var i = u(e, a), c = M.S;
            c !== null && c(f, i), fv(l, t, i);
        }
        catch (y) {
            Ki(l, t, y);
        }
        finally {
            n !== null && f.types !== null && (n.types = f.types), M.T = n;
        }
    }
    else
        try {
            n = u(e, a), fv(l, t, n);
        }
        catch (y) {
            Ki(l, t, y);
        } }
    function fv(l, t, u) { u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(function (a) { iv(l, t, a); }, function (a) { return Ki(l, t, a); }) : iv(l, t, u); }
    function iv(l, t, u) { t.status = "fulfilled", t.value = u, cv(t), l.state = u, t = l.pending, t !== null && (u = t.next, u === t ? l.pending = null : (u = u.next, t.next = u, nv(l, u))); }
    function Ki(l, t, u) { var a = l.pending; if (l.pending = null, a !== null) {
        a = a.next;
        do
            t.status = "rejected", t.reason = u, cv(t), t = t.next;
        while (t !== a);
    } l.action = null; }
    function cv(l) { l = l.listeners; for (var t = 0; t < l.length; t++)
        (0, l[t])(); }
    function ov(l, t) { return t; }
    function vv(l, t) { if (J) {
        var u = rl.formState;
        if (u !== null) {
            l: {
                var a = Z;
                if (J) {
                    if (gl) {
                        t: {
                            for (var e = gl, n = Mt; e.nodeType !== 8;) {
                                if (!n) {
                                    e = null;
                                    break t;
                                }
                                if (e = Ct(e.nextSibling), e === null) {
                                    e = null;
                                    break t;
                                }
                            }
                            n = e.data, e = n === "F!" || n === "F" ? e : null;
                        }
                        if (e) {
                            gl = Ct(e.nextSibling), a = e.data === "F!";
                            break l;
                        }
                    }
                    _u(a);
                }
                a = !1;
            }
            a && (t = u[0]);
        }
    } return u = ut(), u.memoizedState = u.baseState = t, a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ov, lastRenderedState: t }, u.queue = a, u = Uv.bind(null, Z, a), a.dispatch = u, a = Li(!1), n = ki.bind(null, Z, !1, a.queue), a = ut(), e = { state: t, dispatch: null, action: l, pending: null }, a.queue = e, u = _s.bind(null, Z, e, n, u), e.dispatch = u, a.memoizedState = l, [t, u, !1]; }
    function mv(l) { var t = Ml(); return dv(t, yl, l); }
    function dv(l, t, u) { if (t = Vi(l, t, ov)[0], l = Kn(mu)[0], typeof t == "object" && t !== null && typeof t.then == "function")
        try {
            var a = qe(t);
        }
        catch (f) {
            throw f === pa ? pn : f;
        }
    else
        a = t; t = Ml(); var e = t.queue, n = e.dispatch; return u !== t.memoizedState && (Z.flags |= 2048, Qa(9, { destroy: void 0 }, Os.bind(null, e, u), null)), [a, n, l]; }
    function Os(l, t) { l.action = t; }
    function yv(l) { var t = Ml(), u = yl; if (u !== null)
        return dv(t, u, l); Ml(), t = t.memoizedState, u = Ml(); var a = u.queue.dispatch; return u.memoizedState = l, [t, a, !1]; }
    function Qa(l, t, u, a) { return l = { tag: l, create: u, deps: a, inst: t, next: null }, t = Z.updateQueue, t === null && (t = xn(), Z.updateQueue = t), u = t.lastEffect, u === null ? t.lastEffect = l.next = l : (a = u.next, u.next = l, l.next = a, t.lastEffect = l), l; }
    function sv() { return Ml().memoizedState; }
    function Jn(l, t, u, a) { var e = ut(); Z.flags |= l, e.memoizedState = Qa(1 | t, { destroy: void 0 }, u, a === void 0 ? null : a); }
    function wn(l, t, u, a) { var e = Ml(); a = a === void 0 ? null : a; var n = e.memoizedState.inst; yl !== null && a !== null && Bi(a, yl.memoizedState.deps) ? e.memoizedState = Qa(t, n, u, a) : (Z.flags |= l, e.memoizedState = Qa(1 | t, n, u, a)); }
    function rv(l, t) { Jn(8390656, 8, l, t); }
    function Ji(l, t) { wn(2048, 8, l, t); }
    function As(l) { Z.flags |= 4; var t = Z.updateQueue; if (t === null)
        t = xn(), Z.updateQueue = t, t.events = [l];
    else {
        var u = t.events;
        u === null ? t.events = [l] : u.push(l);
    } }
    function hv(l) { var t = Ml().memoizedState; return As({ ref: t, nextImpl: l }), function () { if ((nl & 2) !== 0)
        throw Error(h(440)); return t.impl.apply(void 0, arguments); }; }
    function gv(l, t) { return wn(4, 2, l, t); }
    function Sv(l, t) { return wn(4, 4, l, t); }
    function Tv(l, t) { if (typeof t == "function") {
        l = l();
        var u = t(l);
        return function () { typeof u == "function" ? u() : t(null); };
    } if (t != null)
        return l = l(), t.current = l, function () { t.current = null; }; }
    function Ev(l, t, u) { u = u != null ? u.concat([l]) : null, wn(4, 4, Tv.bind(null, t, l), u); }
    function wi() { }
    function bv(l, t) { var u = Ml(); t = t === void 0 ? null : t; var a = u.memoizedState; return t !== null && Bi(t, a[1]) ? a[0] : (u.memoizedState = [l, t], l); }
    function zv(l, t) { var u = Ml(); t = t === void 0 ? null : t; var a = u.memoizedState; if (t !== null && Bi(t, a[1]))
        return a[0]; if (a = l(), oa) {
        Su(!0);
        try {
            l();
        }
        finally {
            Su(!1);
        }
    } return u.memoizedState = [a, t], a; }
    function $i(l, t, u) { return u === void 0 || (vu & 1073741824) !== 0 && (W & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = u, l = Hm(), Z.lanes |= l, pu |= l, u); }
    function _v(l, t, u, a) { return rt(u, t) ? u : Uu.current !== null ? (l = $i(l, u, a), rt(l, t) || (Rl = !0), l) : (vu & 106) === 0 || (vu & 1073741824) !== 0 && (W & 261930) === 0 ? (Rl = !0, l.memoizedState = u) : (l = Hm(), Z.lanes |= l, pu |= l, t); }
    function Ov(l, t, u, a, e) { var n = X.p; X.p = n !== 0 && 8 > n ? n : 8; var f = M.T, i = {}; i.types = f !== null ? f.types : null, M.T = i, ki(l, !1, t, u); try {
        var c = e(), y = M.S;
        if (y !== null && y(i, c), c !== null && typeof c == "object" && typeof c.then == "function") {
            var g = Es(c, a);
            Ye(l, t, g, Et(l));
        }
        else
            Ye(l, t, a, Et(l));
    }
    catch (E) {
        Ye(l, t, { then: function () { }, status: "rejected", reason: E }, Et());
    }
    finally {
        X.p = n, f !== null && i.types !== null && (f.types = i.types), M.T = f;
    } }
    function Ns() { }
    function Wi(l, t, u, a) { if (l.tag !== 5)
        throw Error(h(476)); var e = Av(l).queue; Ov(l, e, t, lu, u === null ? Ns : function () { return Nv(l), u(a); }); }
    function Av(l) { var t = l.memoizedState; if (t !== null)
        return t; t = { memoizedState: lu, baseState: lu, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: mu, lastRenderedState: lu }, next: null }; var u = {}; return t.next = { memoizedState: u, baseState: u, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: mu, lastRenderedState: u }, next: null }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t; }
    function Nv(l) { var t = Av(l); t.next === null && (t = l.alternate.memoizedState), Ye(l, t.next.queue, {}, Et()); }
    function Fi() { return Ll(ee); }
    function Dv() { return Ml().memoizedState; }
    function Mv() { return Ml().memoizedState; }
    function Ds(l) { for (var t = l.return; t !== null;) {
        switch (t.tag) {
            case 24:
            case 3:
                var u = Et();
                l = Du(u);
                var a = Mu(t, l, u);
                a !== null && (vt(a, t, u), Me(a, t, u)), t = { cache: Oi() }, l.payload = t;
                return;
        }
        t = t.return;
    } }
    function Ms(l, t, u) { var a = Et(); u = { lane: a, revertLane: 0, gesture: null, action: u, hasEagerState: !1, eagerState: null, next: null }, $n(l) ? Cv(t, u) : (u = ri(l, t, u, a), u !== null && (vt(u, l, a), Rv(u, t, a))); }
    function Uv(l, t, u) { var a = Et(); Ye(l, t, u, a); }
    function Ye(l, t, u, a) { var e = { lane: a, revertLane: 0, gesture: null, action: u, hasEagerState: !1, eagerState: null, next: null }; if ($n(l))
        Cv(t, e);
    else {
        var n = l.alternate;
        if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
            try {
                var f = t.lastRenderedState, i = n(f, u);
                if (e.hasEagerState = !0, e.eagerState = i, rt(i, f))
                    return An(l, t, e, 0), rl === null && On(), !1;
            }
            catch { }
        if (u = ri(l, t, e, a), u !== null)
            return vt(u, l, a), Rv(u, t, a), !0;
    } return !1; }
    function ki(l, t, u, a) { if (a = { lane: 2, revertLane: Zc(), gesture: null, action: a, hasEagerState: !1, eagerState: null, next: null }, $n(l)) {
        if (t)
            throw Error(h(479));
    }
    else
        t = ri(l, u, a, 2), t !== null && vt(t, l, 2); }
    function $n(l) { var t = l.alternate; return l === Z || t !== null && t === Z; }
    function Cv(l, t) { Ga = Zn = !0; var u = l.pending; u === null ? t.next = t : (t.next = u.next, u.next = t), l.pending = t; }
    function Rv(l, t, u) { if ((u & 4194048) !== 0) {
        var a = t.lanes;
        a &= l.pendingLanes, u |= a, t.lanes = u, Ho(l, u);
    } }
    var Wn = { readContext: Ll, use: Ln, useCallback: Al, useContext: Al, useEffect: Al, useImperativeHandle: Al, useLayoutEffect: Al, useInsertionEffect: Al, useMemo: Al, useReducer: Al, useRef: Al, useState: Al, useDebugValue: Al, useDeferredValue: Al, useTransition: Al, useSyncExternalStore: Al, useId: Al, useHostTransitionStatus: Al, useFormState: Al, useActionState: Al, useOptimistic: Al, useMemoCache: Al, useCacheRefresh: Al, useEffectEvent: Al }, Hv = { readContext: Ll, use: Ln, useCallback: function (l, t) { return ut().memoizedState = [l, t === void 0 ? null : t], l; }, useContext: Ll, useEffect: rv, useImperativeHandle: function (l, t, u) { u = u != null ? u.concat([l]) : null, Jn(4194308, 4, Tv.bind(null, t, l), u); }, useLayoutEffect: function (l, t) { return Jn(4194308, 4, l, t); }, useInsertionEffect: function (l, t) { Jn(4, 2, l, t); }, useMemo: function (l, t) { var u = ut(); t = t === void 0 ? null : t; var a = l(); if (oa) {
            Su(!0);
            try {
                l();
            }
            finally {
                Su(!1);
            }
        } return u.memoizedState = [a, t], a; }, useReducer: function (l, t, u) { var a = ut(); if (u !== void 0) {
            var e = u(t);
            if (oa) {
                Su(!0);
                try {
                    u(t);
                }
                finally {
                    Su(!1);
                }
            }
        }
        else
            e = t; return a.memoizedState = a.baseState = e, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: l, lastRenderedState: e }, a.queue = l, l = l.dispatch = Ms.bind(null, Z, l), [a.memoizedState, l]; }, useRef: function (l) { var t = ut(); return l = { current: l }, t.memoizedState = l; }, useState: function (l) { l = Li(l); var t = l.queue, u = Uv.bind(null, Z, t); return t.dispatch = u, [l.memoizedState, u]; }, useDebugValue: wi, useDeferredValue: function (l, t) { var u = ut(); return $i(u, l, t); }, useTransition: function () { var l = Li(!1); return l = Ov.bind(null, Z, l.queue, !0, !1), ut().memoizedState = l, [!1, l]; }, useSyncExternalStore: function (l, t, u) { var a = Z, e = ut(); if (J) {
            if (u === void 0)
                throw Error(h(407));
            u = u();
        }
        else {
            if (u = t(), rl === null)
                throw Error(h(349));
            (W & 127) !== 0 || P0(a, t, u);
        } e.memoizedState = u; var n = { value: u, getSnapshot: t }; return e.queue = n, rv(tv.bind(null, a, n, l), [l]), a.flags |= 2048, Qa(9, { destroy: void 0 }, lv.bind(null, a, n, u, t), null), u; }, useId: function () { var l = ut(), t = rl.identifierPrefix; if (J) {
            var u = Lt, a = xt;
            u = (a & ~(1 << 32 - yt(a) - 1)).toString(32) + u, t = "_" + t + "R_" + u, u = Vn++, 0 < u && (t += "H" + u.toString(32)), t += "_";
        }
        else
            u = bs++, t = "_" + t + "r_" + u.toString(32) + "_"; return l.memoizedState = t; }, useHostTransitionStatus: Fi, useFormState: vv, useActionState: vv, useOptimistic: function (l) { var t = ut(); t.memoizedState = t.baseState = l; var u = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null }; return t.queue = u, t = ki.bind(null, Z, !0, u), u.dispatch = t, [l, t]; }, useMemoCache: Zi, useCacheRefresh: function () { return ut().memoizedState = Ds.bind(null, Z); }, useEffectEvent: function (l) { var t = ut(), u = { impl: l }; return t.memoizedState = u, function () { if ((nl & 2) !== 0)
            throw Error(h(440)); return u.impl.apply(void 0, arguments); }; } }, qv = { readContext: Ll, use: Ln, useCallback: bv, useContext: Ll, useEffect: Ji, useImperativeHandle: Ev, useInsertionEffect: gv, useLayoutEffect: Sv, useMemo: zv, useReducer: Kn, useRef: sv, useState: function () { return Kn(mu); }, useDebugValue: wi, useDeferredValue: function (l, t) { var u = Ml(); return _v(u, yl.memoizedState, l, t); }, useTransition: function () { var l = Kn(mu)[0], t = Ml().memoizedState; return [typeof l == "boolean" ? l : qe(l), t]; }, useSyncExternalStore: I0, useId: Dv, useHostTransitionStatus: Fi, useFormState: mv, useActionState: mv, useOptimistic: function (l, t) { var u = Ml(); return ev(u, yl, l, t); }, useMemoCache: Zi, useCacheRefresh: Mv, useEffectEvent: hv }, Us = { readContext: Ll, use: Ln, useCallback: bv, useContext: Ll, useEffect: Ji, useImperativeHandle: Ev, useInsertionEffect: gv, useLayoutEffect: Sv, useMemo: zv, useReducer: xi, useRef: sv, useState: function () { return xi(mu); }, useDebugValue: wi, useDeferredValue: function (l, t) { var u = Ml(); return yl === null ? $i(u, l, t) : _v(u, yl.memoizedState, l, t); }, useTransition: function () { var l = xi(mu)[0], t = Ml().memoizedState; return [typeof l == "boolean" ? l : qe(l), t]; }, useSyncExternalStore: I0, useId: Dv, useHostTransitionStatus: Fi, useFormState: yv, useActionState: yv, useOptimistic: function (l, t) { var u = Ml(); return yl !== null ? ev(u, yl, l, t) : (u.baseState = l, [l, u.queue.dispatch]); }, useMemoCache: Zi, useCacheRefresh: Mv, useEffectEvent: hv };
    function Ii(l, t, u, a) { t = l.memoizedState, u = u(a, t), u = u == null ? t : x({}, t, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u); }
    var Pi = { enqueueSetState: function (l, t, u) { l = l._reactInternals; var a = Et(), e = Du(a); e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (vt(t, l, a), Me(t, l, a)); }, enqueueReplaceState: function (l, t, u) { l = l._reactInternals; var a = Et(), e = Du(a); e.tag = 1, e.payload = t, u != null && (e.callback = u), t = Mu(l, e, a), t !== null && (vt(t, l, a), Me(t, l, a)); }, enqueueForceUpdate: function (l, t) { l = l._reactInternals; var u = Et(), a = Du(u); a.tag = 2, t != null && (a.callback = t), t = Mu(l, a, u), t !== null && (vt(t, l, u), Me(t, l, u)); } };
    function Yv(l, t, u, a, e, n, f) { return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, f) : t.prototype && t.prototype.isPureReactComponent ? !Ee(u, a) || !Ee(e, n) : !0; }
    function pv(l, t, u, a) { l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(u, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(u, a), t.state !== l && Pi.enqueueReplaceState(t, t.state, null); }
    function va(l, t) { var u = t; if ("ref" in t) {
        u = {};
        for (var a in t)
            a !== "ref" && (u[a] = t[a]);
    } if (l = l.defaultProps) {
        u === t && (u = x({}, u));
        for (var e in l)
            u[e] === void 0 && (u[e] = l[e]);
    } return u; }
    function Bv(l) { _n(l); }
    function Gv(l) { console.error(l); }
    function Xv(l) { _n(l); }
    function Fn(l, t) { try {
        var u = l.onUncaughtError;
        u(t.value, { componentStack: t.stack });
    }
    catch (a) {
        setTimeout(function () { throw a; });
    } }
    function Qv(l, t, u) { try {
        var a = l.onCaughtError;
        a(u.value, { componentStack: u.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
    }
    catch (e) {
        setTimeout(function () { throw e; });
    } }
    function lc(l, t, u) { return u = Du(u), u.tag = 3, u.payload = { element: null }, u.callback = function () { Fn(l, t); }, u; }
    function jv(l) { return l = Du(l), l.tag = 3, l; }
    function Zv(l, t, u, a) { var e = u.type.getDerivedStateFromError; if (typeof e == "function") {
        var n = a.value;
        l.payload = function () { return e(n); }, l.callback = function () { Qv(t, u, a); };
    } var f = u.stateNode; f !== null && typeof f.componentDidCatch == "function" && (l.callback = function () { Qv(t, u, a), typeof e != "function" && (Bu === null ? Bu = new Set([this]) : Bu.add(this)); var i = a.stack; this.componentDidCatch(a.value, { componentStack: i !== null ? i : "" }); }); }
    function Cs(l, t, u, a, e) { if (u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
        if (t = u.alternate, t !== null && ua(t, u, e, !0), u = Kl.current, u !== null) {
            switch (u.tag) {
                case 31:
                case 13:
                case 19: return kl === null ? Sf() : u.alternate === null && Nl === 0 && (Nl = 3), u.flags &= -257, u.flags |= 65536, u.lanes = e, a === Bn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? u.updateQueue = new Set([a]) : t.add(a), Xc(l, a, e)), !1;
                case 22: return u.flags |= 65536, a === Bn ? u.flags |= 16384 : (t = u.updateQueue, t === null ? (t = { transitions: null, markerInstances: null, retryQueue: new Set([a]) }, u.updateQueue = t) : (u = t.retryQueue, u === null ? t.retryQueue = new Set([a]) : u.add(a)), Xc(l, a, e)), !1;
            }
            throw Error(h(435, u.tag));
        }
        return Xc(l, a, e), Sf(), !1;
    } if (J)
        return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = e, a !== Ei && (l = Error(h(422), { cause: a }), _e(At(l, u)))) : (a !== Ei && (t = Error(h(423), { cause: a }), _e(At(t, u))), l = l.current.alternate, l.flags |= 65536, e &= -e, l.lanes |= e, a = At(a, u), e = lc(l.stateNode, a, e), Ci(l, e), Nl !== 4 && (Nl = 2)), !1; var n = Error(h(520), { cause: a }); if (n = At(n, u), Ve === null ? Ve = [n] : Ve.push(n), Nl !== 4 && (Nl = 2), t === null)
        return !0; a = At(a, u), u = t; do {
        switch (u.tag) {
            case 3: return u.flags |= 65536, l = e & -e, u.lanes |= l, l = lc(u.stateNode, a, l), Ci(u, l), !1;
            case 1:
                if (t = u.type, n = u.stateNode, (u.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Bu === null || !Bu.has(n))))
                    return u.flags |= 65536, e &= -e, u.lanes |= e, e = jv(e), Zv(e, l, u, a), Ci(u, e), !1;
                break;
            case 22: if (u.memoizedState !== null)
                return u.flags |= 65536, !1;
        }
        u = u.return;
    } while (u !== null); return !1; }
    var tc = Error(h(461)), Rl = !1;
    function Yl(l, t, u, a) { t.child = l === null ? K0(t, null, u, a) : ca(t, l.child, u, a); }
    function Vv(l, t, u, a, e) { u = u.render; var n = t.ref; if ("ref" in a) {
        var f = {};
        for (var i in a)
            i !== "ref" && (f[i] = a[i]);
    }
    else
        f = a; return aa(t), a = Gi(l, t, u, f, n, e), i = Xi(), l !== null && !Rl ? (Qi(l, t, e), du(l, t, e)) : (J && i && Un(t), t.flags |= 1, Yl(l, t, a, e), t.child); }
    function xv(l, t, u, a, e) { if (l === null) {
        var n = u.type;
        return typeof n == "function" && !hi(n) && n.defaultProps === void 0 && u.compare === null ? (t.tag = 15, t.type = n, Lv(l, t, n, a, e)) : (l = Dn(u.type, null, a, t, t.mode, e), l.ref = t.ref, l.return = t, t.child = l);
    } if (n = l.child, !oc(l, e)) {
        var f = n.memoizedProps;
        if (u = u.compare, u = u !== null ? u : Ee, u(f, a) && l.ref === t.ref)
            return du(l, t, e);
    } return t.flags |= 1, l = fu(n, a), l.ref = t.ref, l.return = t, t.child = l; }
    function Lv(l, t, u, a, e) { if (l !== null) {
        var n = l.memoizedProps;
        if (Ee(n, a) && l.ref === t.ref)
            if (Rl = !1, t.pendingProps = a = n, oc(l, e))
                (l.flags & 131072) !== 0 && (Rl = !0);
            else
                return t.lanes = l.lanes, du(l, t, e);
    } return uc(l, t, u, a, e); }
    function Kv(l, t, u, a) { var e = a.children, n = l !== null ? l.memoizedState : null; if (l === null && t.stateNode === null && (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), a.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
            if (n = n !== null ? n.baseLanes | u : u, l !== null) {
                for (a = t.child = l.child, e = 0; a !== null;)
                    e = e | a.lanes | a.childLanes, a = a.sibling;
                a = e & ~n;
            }
            else
                a = 0, t.child = null;
            return Jv(l, t, n, u, a);
        }
        if ((u & 536870912) !== 0)
            t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Yn(t, n !== null ? n.cachePool : null), n !== null ? $0(t, n) : Hi(), W0(t);
        else
            return a = t.lanes = 536870912, Jv(l, t, n !== null ? n.baseLanes | u : u, u, a);
    }
    else
        n !== null ? (Yn(t, n.cachePool), $0(t, n), Ru(), t.memoizedState = null) : (l !== null && Yn(t, null), Hi(), Ru()); return Yl(l, t, e, u), t.child; }
    function pe(l, t) { return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t.sibling; }
    function Jv(l, t, u, a, e) { var n = Ni(); return n = n === null ? null : { parent: Ul._currentValue, pool: n }, t.memoizedState = { baseLanes: u, cachePool: n }, l !== null && Yn(t, null), Hi(), W0(t), l !== null && ua(l, t, a, !0), t.childLanes = e, null; }
    function kn(l, t) { return t = In({ mode: t.mode, children: t.children }, l.mode), t.ref = l.ref, l.child = t, t.return = l, t; }
    function wv(l, t, u) { return ca(t, l.child, null, u), l = kn(t, t.pendingProps), l.flags |= 2, ht(t), t.memoizedState = null, l; }
    function Rs(l, t, u) { var a = t.pendingProps, e = (t.flags & 128) !== 0; if (t.flags &= -129, l === null) {
        if (J) {
            if (a.mode === "hidden")
                return l = kn(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, pe(null, l);
            if (Yi(t), (l = gl) ? (l = Td(l, Mt), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = { dehydrated: l, treeContext: bu !== null ? { id: xt, overflow: Lt } : null, retryLane: 536870912, hydrationErrors: null }, u = C0(l), u.return = t, t.child = u, Xl = t, gl = null)) : l = null, l === null)
                throw _u(t);
            return t.lanes = 536870912, null;
        }
        return kn(t, a);
    } var n = l.memoizedState; if (n !== null) {
        var f = n.dehydrated;
        if (Yi(t), e)
            if (t.flags & 256)
                t.flags &= -257, t = wv(l, t, u);
            else if (t.memoizedState !== null)
                t.child = l.child, t.flags |= 128, t = null;
            else
                throw Error(h(558));
        else if (Rl || ua(l, t, u, !1), e = (u & l.childLanes) !== 0, Rl || e) {
            if (Uu.current === null) {
                if (a = rl, a !== null && (f = qo(a, u), f !== 0 && f !== n.retryLane))
                    throw n.retryLane = f, Iu(l, f), vt(a, l, f), tc;
                Sf();
            }
            t = wv(l, t, u);
        }
        else
            l = n.treeContext, gl = Ct(f.nextSibling), Xl = t, J = !0, zu = null, Mt = !1, l !== null && q0(t, l), t = kn(t, a), t.flags |= 134221824;
        return t;
    } return l = fu(l.child, { mode: a.mode, children: a.children }), l.ref = t.ref, t.child = l, l.return = t, l; }
    function ja(l, t) { var u = t.ref; if (u === null)
        l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
        if (typeof u != "function" && typeof u != "object")
            throw Error(h(284));
        (l === null || l.ref !== u) && (t.flags |= 4194816);
    } }
    function uc(l, t, u, a, e) { return aa(t), u = Gi(l, t, u, a, void 0, e), a = Xi(), l !== null && !Rl ? (Qi(l, t, e), du(l, t, e)) : (J && a && Un(t), t.flags |= 1, Yl(l, t, u, e), t.child); }
    function $v(l, t, u, a, e, n) { return aa(t), t.updateQueue = null, u = k0(t, a, u, e), F0(l), a = Xi(), l !== null && !Rl ? (Qi(l, t, n), du(l, t, n)) : (J && a && Un(t), t.flags |= 1, Yl(l, t, u, n), t.child); }
    function Wv(l, t, u, a, e) { if (aa(t), t.stateNode === null) {
        var n = Ca, f = u.contextType;
        typeof f == "object" && f !== null && (n = Ll(f)), n = new u(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Pi, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Mi(t), f = u.contextType, n.context = typeof f == "object" && f !== null ? Ll(f) : Ca, n.state = t.memoizedState, f = u.getDerivedStateFromProps, typeof f == "function" && (Ii(t, u, f, a), n.state = t.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (f = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), f !== n.state && Pi.enqueueReplaceState(n, n.state, null), Ce(t, a, n, e), Ue(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    }
    else if (l === null) {
        n = t.stateNode;
        var i = t.memoizedProps, c = va(u, i);
        n.props = c;
        var y = n.context, g = u.contextType;
        f = Ca, typeof g == "object" && g !== null && (f = Ll(g));
        var E = u.getDerivedStateFromProps;
        g = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, g || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || y !== f) && pv(t, n, a, f), Nu = !1;
        var m = t.memoizedState;
        n.state = m, Ce(t, a, n, e), Ue(), y = t.memoizedState, i || m !== y || Nu ? (typeof E == "function" && (Ii(t, u, E, a), y = t.memoizedState), (c = Nu || Yv(t, u, c, a, m, y, f)) ? (g || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = f, a = c) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    }
    else {
        n = t.stateNode, Ui(l, t), f = t.memoizedProps, g = va(u, f), n.props = g, E = t.pendingProps, m = n.context, y = u.contextType, c = Ca, typeof y == "object" && y !== null && (c = Ll(y)), i = u.getDerivedStateFromProps, (y = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f !== E || m !== c) && pv(t, n, a, c), Nu = !1, m = t.memoizedState, n.state = m, Ce(t, a, n, e), Ue();
        var r = t.memoizedState;
        f !== E || m !== r || Nu || l !== null && l.dependencies !== null && Hn(l.dependencies) ? (typeof i == "function" && (Ii(t, u, i, a), r = t.memoizedState), (g = Nu || Yv(t, u, g, a, m, r, c) || l !== null && l.dependencies !== null && Hn(l.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, r, c), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(a, r, c)), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = r), n.props = a, n.state = r, n.context = c, a = g) : (typeof n.componentDidUpdate != "function" || f === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || f === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    } return n = a, ja(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, u = a && typeof u.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ca(t, l.child, null, e), t.child = ca(t, null, u, e)) : Yl(l, t, u, e), t.memoizedState = n.state, l = t.child) : l = du(l, t, e), l; }
    function Fv(l, t, u, a) { return la(), t.flags |= 256, Yl(l, t, u, a), t.child; }
    var ac = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function ec(l) { return { baseLanes: l, cachePool: Q0() }; }
    function nc(l, t, u) { return l = l !== null ? l.childLanes & ~u : 0, t && (l |= Tt), l; }
    function kv(l, t, u) { var a = t.pendingProps, e = !1, n = (t.flags & 128) !== 0, f; if ((f = n) || (f = l !== null && l.memoizedState === null ? !1 : (Jl.current & 2) !== 0), f && (e = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
        if (J) {
            if (e ? Cu(t) : Ru(), (l = gl) ? (l = Td(l, Mt), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = { dehydrated: l, treeContext: bu !== null ? { id: xt, overflow: Lt } : null, retryLane: 536870912, hydrationErrors: null }, u = C0(l), u.return = t, t.child = u, Xl = t, gl = null)) : l = null, l === null)
                throw _u(t);
            return eo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        return n = a.children, a = a.fallback, e ? (Ru(), e = t.mode, n = In({ mode: "hidden", children: n }, e), a = Pu(a, e, u, null), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = ec(u), a.childLanes = nc(l, f, u), t.memoizedState = ac, pe(null, a)) : (Cu(t), fc(t, n));
    } var i = l.memoizedState; if (i !== null) {
        var c = i.dehydrated;
        if (c !== null)
            return Hs(l, t, n, f, a, c, i, u);
    } return e ? (Ru(), e = a.fallback, n = t.mode, i = l.child, c = i.sibling, a = fu(i, { mode: "hidden", children: a.children }), a.subtreeFlags = i.subtreeFlags & 1206910976, c !== null ? e = fu(c, e) : (e = Pu(e, n, u, null), e.flags |= 2), e.return = t, a.return = t, a.sibling = e, t.child = a, pe(null, a), a = t.child, e = l.child.memoizedState, e === null ? e = ec(u) : (n = e.cachePool, n !== null ? (i = Ul._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = Q0(), e = { baseLanes: e.baseLanes | u, cachePool: n }), a.memoizedState = e, a.childLanes = nc(l, f, u), t.memoizedState = ac, pe(l.child, a)) : (Cu(t), u = l.child, l = u.sibling, u = fu(u, { mode: "visible", children: a.children }), u.return = t, u.sibling = null, l !== null && (f = t.deletions, f === null ? (t.deletions = [l], t.flags |= 16) : f.push(l)), t.child = u, t.memoizedState = null, u); }
    function fc(l, t) { return t = In({ mode: "visible", children: t }, l.mode), t.return = l, l.child = t; }
    function In(l, t) { return l = ft(22, l, null, t), l.lanes = 0, l; }
    function Pn(l, t, u) { return ca(t, l.child, null, u), l = fc(t, t.pendingProps.children), l.flags |= 2, t.memoizedState = null, l; }
    function Hs(l, t, u, a, e, n, f, i) { if (u)
        return t.flags & 256 ? (Cu(t), t.flags &= -257, Pn(l, t, i)) : t.memoizedState !== null ? (Ru(), t.child = l.child, t.flags |= 128, null) : (Ru(), n = e.fallback, f = t.mode, e = In({ mode: "visible", children: e.children }, f), n = Pu(n, f, i, null), n.flags |= 2, e.return = t, n.return = t, e.sibling = n, t.child = e, ca(t, l.child, null, i), e = t.child, e.memoizedState = ec(i), e.childLanes = nc(l, a, i), t.memoizedState = ac, pe(null, e)); if (Cu(t), eo(n)) {
        if (a = n.nextSibling && n.nextSibling.dataset, a)
            var c = a.dgst;
        return a = c, a !== "" && (e = Error(h(419)), e.stack = "", e.digest = a, _e({ value: e, source: null, stack: null })), Pn(l, t, i);
    } if (Rl || ua(l, t, i, !1), a = (i & l.childLanes) !== 0, Rl || a) {
        if (Uu.current !== null)
            return Pn(l, t, i);
        if (a = rl, a !== null && (e = qo(a, i), e !== 0 && e !== f.retryLane))
            throw f.retryLane = e, Iu(l, e), vt(a, l, e), tc;
        return ao(n) || Sf(), Pn(l, t, i);
    } return ao(n) ? (t.flags |= 192, t.child = l.child, null) : (l = f.treeContext, gl = Ct(n.nextSibling), Xl = t, J = !0, zu = null, Mt = !1, l !== null && q0(t, l), t = fc(t, e.children), t.flags |= 134221824, t); }
    function Iv(l, t, u) { l.lanes |= t; var a = l.alternate; a !== null && (a.lanes |= t), Rn(l.return, t, u); }
    function Pv(l) { for (var t = null; l !== null;) {
        var u = l.alternate;
        u !== null && jn(u) === null && (t = l), l = l.sibling;
    } return t; }
    function lf(l, t, u, a, e, n) { var f = l.memoizedState; f === null ? l.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: a, tail: u, tailMode: e, treeForkCount: n } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = u, f.tailMode = e, f.treeForkCount = n); }
    function ic(l) { var t = l.child; for (l.child = null; t !== null;) {
        var u = t.sibling;
        t.sibling = l.child, l.child = t, t = u;
    } }
    function cc(l, t, u) { var a = t.pendingProps, e = a.revealOrder, n = a.tail; a = a.children; var f = Jl.current; if (t.flags & 128)
        return Re(t, f), null; var i = (f & 2) !== 0; if (i ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Re(t, f), e === "backwards" && l !== null ? (ic(l), Yl(l, t, a, u), ic(l)) : Yl(l, t, a, u), a = J ? ze : 0, !i && l !== null && (l.flags & 128) !== 0)
        l: for (l = t.child; l !== null;) {
            if (l.tag === 13)
                l.memoizedState !== null && Iv(l, u, t);
            else if (l.tag === 19)
                Iv(l, u, t);
            else if (l.child !== null) {
                l.child.return = l, l = l.child;
                continue;
            }
            if (l === t)
                break l;
            for (; l.sibling === null;) {
                if (l.return === null || l.return === t)
                    break l;
                l = l.return;
            }
            l.sibling.return = l.return, l = l.sibling;
        } switch (e) {
        case "backwards":
            u = Pv(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null, ic(t)), lf(t, !0, e, null, n, a);
            break;
        case "unstable_legacy-backwards":
            for (u = null, e = t.child, t.child = null; e !== null;) {
                if (l = e.alternate, l !== null && jn(l) === null) {
                    t.child = e;
                    break;
                }
                l = e.sibling, e.sibling = u, u = e, e = l;
            }
            lf(t, !0, u, null, n, a);
            break;
        case "together":
            lf(t, !1, null, null, void 0, a);
            break;
        case "independent":
            t.memoizedState = null;
            break;
        default: u = Pv(t.child), u === null ? (e = t.child, t.child = null) : (e = u.sibling, u.sibling = null), lf(t, !1, e, u, n, a);
    } return t.child; }
    function lm(l, t, u) { var a = t.pendingProps; return Ou(t, t.type, a.value), Yl(l, t, a.children, u), t.child; }
    function du(l, t, u) { if (l !== null && (t.dependencies = l.dependencies), pu |= t.lanes, (u & t.childLanes) === 0)
        if (l !== null) {
            if (ua(l, t, u, !1), (u & t.childLanes) === 0)
                return null;
        }
        else
            return null; if (l !== null && t.child !== l.child)
        throw Error(h(153)); if (t.child !== null) {
        for (l = t.child, u = fu(l, l.pendingProps), t.child = u, u.return = t; l.sibling !== null;)
            l = l.sibling, u = u.sibling = fu(l, l.pendingProps), u.return = t;
        u.sibling = null;
    } return t.child; }
    function oc(l, t) { return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Hn(l))); }
    function qs(l, t, u) { switch (t.tag) {
        case 3:
            en(t, t.stateNode.containerInfo), Ou(t, Ul, l.memoizedState.cache), la();
            break;
        case 27:
        case 5:
            Bf(t);
            break;
        case 4:
            en(t, t.stateNode.containerInfo);
            break;
        case 10:
            Ou(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128, Yi(t), null;
            break;
        case 13:
            var a = t.memoizedState;
            if (a !== null) {
                if (a.dehydrated !== null)
                    return Cu(t), t.flags |= 128, null;
                a = ua(l, t, u, !1);
                var e = t.child.childLanes;
                return a || (u & e) !== 0 ? kv(l, t, u) : (Cu(t), l = du(l, t, u), l !== null ? l.sibling : null);
            }
            Cu(t);
            break;
        case 19:
            if (t.flags & 128)
                return cc(l, t, u);
            if (e = (l.flags & 128) !== 0, a = (u & t.childLanes) !== 0, a || (ua(l, t, u, !1), a = (u & t.childLanes) !== 0), e) {
                if (a)
                    return cc(l, t, u);
                t.flags |= 128;
            }
            if (e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null, e.lastEffect = null), Re(t, Jl.current), a)
                break;
            return null;
        case 22: return t.lanes = 0, Kv(l, t, u, t.pendingProps);
        case 24: Ou(t, Ul, l.memoizedState.cache);
    } return du(l, t, u); }
    function tm(l, t, u) { if (l !== null)
        if (l.memoizedProps !== t.pendingProps)
            Rl = !0;
        else {
            if (!oc(l, u) && (t.flags & 128) === 0)
                return Rl = !1, qs(l, t, u);
            Rl = (l.flags & 131072) !== 0;
        }
    else
        Rl = !1, J && (t.flags & 1048576) !== 0 && H0(t, ze, t.index); switch (t.lanes = 0, t.tag) {
        case 16:
            l: {
                var a = t.pendingProps;
                if (l = fa(t.elementType), t.type = l, typeof l == "function")
                    hi(l) ? (a = va(l, a), t.tag = 1, t = Wv(null, t, l, a, u)) : (t.tag = 0, t = uc(null, t, l, a, u));
                else {
                    if (l != null) {
                        var e = l.$$typeof;
                        if (e === A) {
                            t.tag = 11, t = Vv(null, t, l, a, u);
                            break l;
                        }
                        else if (e === sl) {
                            t.tag = 14, t = xv(null, t, l, a, u);
                            break l;
                        }
                        else if (e === Bl) {
                            t.tag = 10, t.type = l, t = lm(null, t, u);
                            break l;
                        }
                    }
                    throw t = ul(l) || l, Error(h(306, t, ""));
                }
            }
            return t;
        case 0: return uc(l, t, t.type, t.pendingProps, u);
        case 1: return a = t.type, e = va(a, t.pendingProps), Wv(l, t, a, e, u);
        case 3:
            l: {
                if (en(t, t.stateNode.containerInfo), l === null)
                    throw Error(h(387));
                a = t.pendingProps;
                var n = t.memoizedState;
                e = n.element, Ui(l, t), Ce(t, a, null, u);
                var f = t.memoizedState;
                if (a = f.cache, Ou(t, Ul, a), a !== n.cache && _i(t, [Ul], u, !0), Ue(), a = f.element, n.isDehydrated)
                    if (n = { element: a, isDehydrated: !1, cache: f.cache }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
                        t = Fv(l, t, a, u);
                        break l;
                    }
                    else if (a !== e) {
                        e = At(Error(h(424)), t), _e(e), t = Fv(l, t, a, u);
                        break l;
                    }
                    else
                        for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, gl = Ct(l.firstChild), Xl = t, J = !0, zu = null, Mt = !0, u = K0(t, null, a, u), t.child = u; u;)
                            u.flags = u.flags & -3 | 134221824, u = u.sibling;
                else {
                    if (la(), a === e) {
                        t = du(l, t, u);
                        break l;
                    }
                    Yl(l, t, a, u);
                }
                t = t.child;
            }
            return t;
        case 26: return ja(l, t), l === null ? (u = Nd(t.type, null, t.pendingProps, null)) ? t.memoizedState = u : J || (t.stateNode = nd(t.type, t.pendingProps, hu.current, t)) : t.memoizedState = Nd(t.type, l.memoizedProps, t.pendingProps, l.memoizedState), null;
        case 27: return Bf(t), l === null && J && (a = t.stateNode = zd(t.type, t.pendingProps, hu.current), Xl = t, Mt = !0, e = gl, Qu(t.type) ? (no = e, gl = Ct(a.firstChild)) : gl = e), Yl(l, t, t.pendingProps.children, u), ja(l, t), l === null && (t.flags |= 4194304), t.child;
        case 5: return l === null && J && ((e = a = gl) && (a = D1(a, t.type, t.pendingProps, Mt), a !== null ? (t.stateNode = a, Xl = t, gl = Ct(a.firstChild), Mt = !1, e = !0) : e = !1), e || _u(t)), Bf(t), e = t.type, n = t.pendingProps, f = l !== null ? l.memoizedProps : null, a = n.children, Fc(e, n) ? a = null : f !== null && Fc(e, f) && (t.flags |= 32), t.memoizedState !== null && (e = Gi(l, t, zs, null, null, u), ee._currentValue = e), ja(l, t), Yl(l, t, a, u), t.child;
        case 6: return l === null && J && ((l = u = gl) && (u = M1(u, t.pendingProps, Mt), u !== null ? (t.stateNode = u, Xl = t, gl = null, l = !0) : l = !1), l || _u(t)), null;
        case 13: return kv(l, t, u);
        case 4: return en(t, t.stateNode.containerInfo), a = t.pendingProps, l === null ? t.child = ca(t, null, a, u) : Yl(l, t, a, u), t.child;
        case 11: return Vv(l, t, t.type, t.pendingProps, u);
        case 7: return a = t.pendingProps, ja(l, t), Yl(l, t, a, u), t.child;
        case 8: return Yl(l, t, t.pendingProps.children, u), t.child;
        case 12: return Yl(l, t, t.pendingProps.children, u), t.child;
        case 10: return lm(l, t, u);
        case 9: return e = t.type._context, a = t.pendingProps.children, aa(t), e = Ll(e), a = a(e), t.flags |= 1, Yl(l, t, a, u), t.child;
        case 14: return xv(l, t, t.type, t.pendingProps, u);
        case 15: return Lv(l, t, t.type, t.pendingProps, u);
        case 19: return cc(l, t, u);
        case 31: return Rs(l, t, u);
        case 22: return Kv(l, t, u, t.pendingProps);
        case 24: return aa(t), a = Ll(Ul), l === null ? (e = Ni(), e === null && (e = rl, n = Oi(), e.pooledCache = n, n.refCount++, n !== null && (e.pooledCacheLanes |= u), e = n), t.memoizedState = { parent: a, cache: e }, Mi(t), Ou(t, Ul, e)) : ((l.lanes & u) !== 0 && (Ui(l, t), Ce(t, null, null, u), Ue()), e = l.memoizedState, n = t.memoizedState, e.parent !== a ? (e = { parent: a, cache: a }, t.memoizedState = e, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = e), Ou(t, Ul, a)) : (a = n.cache, Ou(t, Ul, a), a !== e.cache && _i(t, [Ul], u, !0))), Yl(l, t, t.pendingProps.children, u), t.child;
        case 30: return t.stateNode === null && (t.stateNode = { autoName: null, paired: null, clones: null, ref: null }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : J && Un(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : ja(l, t), Yl(l, t, a.children, u), t.child;
        case 29: throw t.pendingProps;
    } throw Error(h(156, t.tag)); }
    function yu(l) { l.flags |= 4; }
    function vc(l, t, u, a, e) { var n; if ((n = (l.mode & 32) !== 0) && (n = u === null ? Cd(t, a) : Cd(t, a) && (a.src !== u.src || a.srcSet !== u.srcSet)), n) {
        if (l.flags |= 16777216, (e & 335544128) === e)
            if (l.stateNode.complete)
                l.flags |= 8192;
            else if (Bm())
                l.flags |= 8192;
            else
                throw ia = Bn, Di;
    }
    else
        l.flags &= -16777217; }
    function um(l, t) { if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        l.flags &= -16777217;
    else if (l.flags |= 16777216, !Rd(t))
        if (Bm())
            l.flags |= 8192;
        else
            throw ia = Bn, Di; }
    function tf(l, t) { t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Co() : 536870912, l.lanes |= t, Ka |= t); }
    function Be(l, t) { if (!J)
        switch (l.tailMode) {
            case "visible": break;
            case "collapsed":
                for (var u = l.tail, a = null; u !== null;)
                    u.alternate !== null && (a = u), u = u.sibling;
                a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
                break;
            default:
                for (t = l.tail, u = null; t !== null;)
                    t.alternate !== null && (u = t), t = t.sibling;
                u === null ? l.tail = null : u.sibling = null;
        } }
    function Sl(l) { var t = l.alternate !== null && l.alternate.child === l.child, u = 0, a = 0; if (t)
        for (var e = l.child; e !== null;)
            u |= e.lanes | e.childLanes, a |= e.subtreeFlags & 1206910976, a |= e.flags & 1206910976, e.return = l, e = e.sibling;
    else
        for (e = l.child; e !== null;)
            u |= e.lanes | e.childLanes, a |= e.subtreeFlags, a |= e.flags, e.return = l, e = e.sibling; return l.subtreeFlags |= a, l.childLanes = u, t; }
    function Ys(l, t, u) { var a = t.pendingProps; switch (Ti(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14: return Sl(t), null;
        case 1: return Sl(t), null;
        case 3: return u = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ou(Ul), ga(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (qa(t) ? yu(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, bi())), Sl(t), null;
        case 26:
            var e = t.type, n = t.memoizedState;
            return l === null ? (yu(t), n !== null ? (Sl(t), um(t, n)) : (Sl(t), vc(t, e, null, a, u))) : n ? n !== l.memoizedState ? (yu(t), Sl(t), um(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && yu(t), Sl(t), vc(t, e, l, a, u)), null;
        case 27:
            if (nn(t), u = hu.current, e = t.type, l !== null && t.stateNode != null)
                l.memoizedProps !== a && yu(t);
            else {
                if (!a) {
                    if (t.stateNode === null)
                        throw Error(h(166));
                    return Sl(t), t.subtreeFlags &= -33554433, null;
                }
                l = Zt.current, qa(t) ? Y0(t) : (l = zd(e, a, u), t.stateNode = l, yu(t));
            }
            return Sl(t), t.subtreeFlags &= -33554433, null;
        case 5:
            if (nn(t), e = t.type, l !== null && t.stateNode != null)
                l.memoizedProps !== a && yu(t);
            else {
                if (!a) {
                    if (t.stateNode === null)
                        throw Error(h(166));
                    return Sl(t), t.subtreeFlags &= -33554433, null;
                }
                if (n = Zt.current, qa(t))
                    Y0(t);
                else {
                    var f = we(hu.current);
                    switch (n) {
                        case 1:
                            n = f.createElementNS("http://www.w3.org/2000/svg", e);
                            break;
                        case 2:
                            n = f.createElementNS("http://www.w3.org/1998/Math/MathML", e);
                            break;
                        default: switch (e) {
                            case "svg":
                                n = f.createElementNS("http://www.w3.org/2000/svg", e);
                                break;
                            case "math":
                                n = f.createElementNS("http://www.w3.org/1998/Math/MathML", e);
                                break;
                            case "script":
                                n = f.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild);
                                break;
                            case "select":
                                n = typeof a.is == "string" ? f.createElement("select", { is: a.is }) : f.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                                break;
                            default: n = typeof a.is == "string" ? f.createElement(e, { is: a.is }) : f.createElement(e);
                        }
                    }
                    n[xl] = t, n[nt] = a;
                    l: for (f = t.child; f !== null;) {
                        if (f.tag === 5 || f.tag === 6)
                            n.appendChild(f.stateNode);
                        else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                            f.child.return = f, f = f.child;
                            continue;
                        }
                        if (f === t)
                            break l;
                        for (; f.sibling === null;) {
                            if (f.return === null || f.return === t)
                                break l;
                            f = f.return;
                        }
                        f.sibling.return = f.return, f = f.sibling;
                    }
                    t.stateNode = n;
                    l: switch ($l(n, e, a), e) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                            a = !!a.autoFocus;
                            break l;
                        case "img":
                            a = !0;
                            break l;
                        default: a = !1;
                    }
                    a && yu(t);
                }
            }
            return Sl(t), t.subtreeFlags &= -33554433, vc(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, u), null;
        case 6:
            if (l && t.stateNode != null)
                l.memoizedProps !== a && yu(t);
            else {
                if (typeof a != "string" && t.stateNode === null)
                    throw Error(h(166));
                if (l = hu.current, qa(t)) {
                    if (l = t.stateNode, u = t.memoizedProps, a = null, e = Xl, e !== null)
                        switch (e.tag) {
                            case 27:
                            case 5: a = e.memoizedProps;
                        }
                    l[xl] = t, l = !!(l.nodeValue === u || a !== null && a.suppressHydrationWarning === !0 || td(l.nodeValue, u)), l || _u(t, !0);
                }
                else
                    l = we(l).createTextNode(a), l[xl] = t, t.stateNode = l;
            }
            return Sl(t), null;
        case 31:
            if (u = t.memoizedState, l === null || l.memoizedState !== null) {
                if (a = qa(t), u !== null) {
                    if (l === null) {
                        if (!a)
                            throw Error(h(318));
                        if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l)
                            throw Error(h(557));
                        l[xl] = t;
                    }
                    else
                        la(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                    Sl(t), l = !1;
                }
                else
                    u = bi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
                if (!l)
                    return t.flags & 256 ? (ht(t), t) : (ht(t), null);
                if ((t.flags & 128) !== 0)
                    throw Error(h(558));
            }
            return Sl(t), null;
        case 13:
            if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
                if (e = qa(t), a !== null && a.dehydrated !== null) {
                    if (l === null) {
                        if (!e)
                            throw Error(h(318));
                        if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e)
                            throw Error(h(317));
                        e[xl] = t;
                    }
                    else
                        la(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
                    Sl(t), e = !1;
                }
                else
                    e = bi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), e = !0;
                if (!e)
                    return t.flags & 256 ? (ht(t), t) : (ht(t), null);
            }
            return ht(t), (t.flags & 128) !== 0 ? (t.lanes = u, t) : (u = a !== null, l = l !== null && l.memoizedState !== null, u && (a = t.child, e = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (e = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== e && (a.flags |= 2048)), u !== l && u && (t.child.flags |= 8192), tf(t, t.updateQueue), Sl(t), null);
        case 4: return ga(), l === null && Kc(t.stateNode.containerInfo), t.flags |= 67108864, Sl(t), null;
        case 10: return ou(t.type), Sl(t), null;
        case 19:
            if (pi(t), a = t.memoizedState, a === null)
                return Sl(t), null;
            if (e = (t.flags & 128) !== 0, n = a.rendering, n === null)
                if (e)
                    Be(a, !1);
                else {
                    if (Nl !== 0 || l !== null && (l.flags & 128) !== 0)
                        for (l = t.child; l !== null;) {
                            if (n = jn(l), n !== null) {
                                for (t.flags |= 128, Be(a, !1), l = n.updateQueue, t.updateQueue = l, tf(t, l), t.subtreeFlags = 0, l = u, u = t.child; u !== null;)
                                    U0(u, l), u = u.sibling;
                                return Re(t, Jl.current & 1 | 2), J && iu(t, a.treeForkCount), t.child;
                            }
                            l = l.sibling;
                        }
                    a.tail !== null && mt() > sf && (t.flags |= 128, e = !0, Be(a, !1), t.lanes = 4194304);
                }
            else {
                if (!e)
                    if (l = jn(n), l !== null) {
                        if (t.flags |= 128, e = !0, l = l.updateQueue, t.updateQueue = l, tf(t, l), Be(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !J)
                            return Sl(t), null;
                    }
                    else
                        2 * mt() - a.renderingStartTime > sf && u !== 536870912 && (t.flags |= 128, e = !0, Be(a, !1), t.lanes = 4194304);
                a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
            }
            if (a.tail !== null) {
                l = a.tail;
                l: {
                    for (u = l; u !== null;) {
                        if (u.alternate !== null) {
                            u = !1;
                            break l;
                        }
                        u = u.sibling;
                    }
                    u = !0;
                }
                return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = mt(), l.sibling = null, n = Jl.current, n = e ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !u || J ? Re(t, n) : (u = n, hl(Kl, t), hl(Jl, u), kl === null && (kl = t)), J && iu(t, a.treeForkCount), l;
            }
            return Sl(t), null;
        case 22:
        case 23: return ht(t), qi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (u & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), u = t.updateQueue, u !== null && tf(t, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== u && (t.flags |= 2048), l !== null && Vl(na), null;
        case 24: return u = null, l !== null && (u = l.memoizedState.cache), t.memoizedState.cache !== u && (t.flags |= 2048), ou(Ul), Sl(t), null;
        case 25: return null;
        case 30: return t.flags |= 33554432, Sl(t), null;
    } throw Error(h(156, t.tag)); }
    function ps(l, t) { switch (Ti(t), t.tag) {
        case 1: return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 3: return ou(Ul), ga(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5: return nn(t), null;
        case 31:
            if (t.memoizedState !== null) {
                if (ht(t), t.alternate === null)
                    throw Error(h(340));
                la();
            }
            return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 13:
            if (ht(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(h(340));
                la();
            }
            return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 19: return pi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
        case 4: return ga(), null;
        case 10: return ou(t.type), null;
        case 22:
        case 23: return ht(t), qi(), l !== null && Vl(na), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
        case 24: return ou(Ul), null;
        case 25: return null;
        default: return null;
    } }
    function am(l, t) { switch (Ti(t), t.tag) {
        case 3:
            ou(Ul), ga();
            break;
        case 26:
        case 27:
        case 5:
            nn(t);
            break;
        case 4:
            ga();
            break;
        case 31:
            t.memoizedState !== null && ht(t);
            break;
        case 13:
            ht(t);
            break;
        case 19:
            pi(t);
            break;
        case 10:
            ou(t.type);
            break;
        case 22:
        case 23:
            ht(t), qi(), l !== null && Vl(na);
            break;
        case 24: ou(Ul);
    } }
    function Ge(l, t) { try {
        var u = t.updateQueue, a = u !== null ? u.lastEffect : null;
        if (a !== null) {
            var e = a.next;
            u = e;
            do {
                if ((u.tag & l) === l) {
                    a = void 0;
                    var n = u.create, f = u.inst;
                    a = n(), f.destroy = a;
                }
                u = u.next;
            } while (u !== e);
        }
    }
    catch (i) {
        vl(t, t.return, i);
    } }
    function Hu(l, t, u) { try {
        var a = t.updateQueue, e = a !== null ? a.lastEffect : null;
        if (e !== null) {
            var n = e.next;
            a = n;
            do {
                if ((a.tag & l) === l) {
                    var f = a.inst, i = f.destroy;
                    if (i !== void 0) {
                        f.destroy = void 0, e = t;
                        var c = u, y = i;
                        try {
                            y();
                        }
                        catch (g) {
                            vl(e, c, g);
                        }
                    }
                }
                a = a.next;
            } while (a !== n);
        }
    }
    catch (g) {
        vl(t, t.return, g);
    } }
    function em(l) { var t = l.updateQueue; if (t !== null) {
        var u = l.stateNode;
        try {
            w0(t, u);
        }
        catch (a) {
            vl(l, l.return, a);
        }
    } }
    function nm(l, t, u) { u.props = va(l.type, l.memoizedProps), u.state = l.memoizedState; try {
        u.componentWillUnmount();
    }
    catch (a) {
        vl(l, t, a);
    } }
    function Kt(l, t) { try {
        var u = l.ref;
        if (u !== null) {
            switch (l.tag) {
                case 26:
                case 27:
                case 5:
                    var a = l.stateNode;
                    break;
                case 30:
                    var e = l.stateNode, n = eu(l.memoizedProps, e);
                    (e.ref === null || e.ref.name !== n) && (e.ref = dd(n)), a = e.ref;
                    break;
                case 7:
                    if (l.stateNode === null) {
                        var f = new bt(l);
                        S(l.child, !1, A1, f, void 0, void 0), l.stateNode = f;
                    }
                    a = l.stateNode;
                    break;
                default: a = l.stateNode;
            }
            typeof u == "function" ? l.refCleanup = u(a) : u.current = a;
        }
    }
    catch (i) {
        vl(l, t, i);
    } }
    function wl(l, t) { var u = l.ref, a = l.refCleanup; if (u !== null)
        if (typeof a == "function")
            try {
                a();
            }
            catch (e) {
                vl(l, t, e);
            }
            finally {
                l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
            }
        else if (typeof u == "function")
            try {
                u(null);
            }
            catch (e) {
                vl(l, t, e);
            }
        else
            u.current = null; }
    function uf(l, t) { if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
        for (var u = 0; u < t.length; u++)
            Sd(l.stateNode, t[u]); }
    function fm(l) { for (var t = l.return; t !== null && (dc(t) && Sd(l.stateNode, t.stateNode), !mc(t));)
        t = t.return; }
    function Xe(l) { for (var t = l.return; t !== null && (dc(t) && N1(l.stateNode, t.stateNode), !mc(t));)
        t = t.return; }
    function mc(l) { return l.tag === 5 || l.tag === 3 || l.tag === 27; }
    function dc(l) { return l && l.tag === 7 && l.stateNode !== null; }
    function yc(l) { var t = l.type, u = l.memoizedProps, a = l.stateNode; try {
        l: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                u.autoFocus && a.focus();
                break l;
            case "img": u.src ? a.src = u.src : u.srcSet && (a.srcset = u.srcSet);
        }
    }
    catch (e) {
        vl(l, l.return, e);
    } }
    function sc(l, t, u) { try {
        var a = l.stateNode;
        i1(a, l.type, u, t), a[nt] = t;
    }
    catch (e) {
        vl(l, l.return, e);
    } }
    function im(l) { return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Qu(l.type) || l.tag === 4; }
    function rc(l) { l: for (;;) {
        for (; l.sibling === null;) {
            if (l.return === null || im(l.return))
                return null;
            l = l.return;
        }
        for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18;) {
            if (l.tag === 27 && Qu(l.type) || l.flags & 2 || l.child === null || l.tag === 4)
                continue l;
            l.child.return = l, l = l.child;
        }
        if (!(l.flags & 2))
            return l.stateNode;
    } }
    function hc(l, t, u, a) { var e = l.tag; if (e === 5 || e === 6)
        e = l.stateNode, t ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(e, t) : (t = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, t.appendChild(e), u = u._reactRootContainer, u != null || t.onclick !== null || (t.onclick = Vt)), uf(l, a), al = !0;
    else if (e !== 4 && (e === 27 && (uf(l, a), a = null, Qu(l.type) && (u = l.stateNode, t = null)), l = l.child, l !== null))
        for (hc(l, t, u, a), l = l.sibling; l !== null;)
            hc(l, t, u, a), l = l.sibling; }
    function af(l, t, u, a) { var e = l.tag; if (e === 5 || e === 6)
        e = l.stateNode, t ? u.insertBefore(e, t) : u.appendChild(e), uf(l, a), al = !0;
    else if (e !== 4 && (e === 27 && (uf(l, a), a = null, Qu(l.type) && (u = l.stateNode)), l = l.child, l !== null))
        for (af(l, t, u, a), l = l.sibling; l !== null;)
            af(l, t, u, a), l = l.sibling; }
    function cm(l) { var t = l.stateNode, u = l.memoizedProps; try {
        for (var a = l.type, e = t.attributes; e.length;)
            t.removeAttributeNode(e[0]);
        $l(t, a, u), t[xl] = l, t[nt] = u;
    }
    catch (n) {
        vl(l, l.return, n);
    } }
    var ef = !1, gt = null;
    function om(l) { (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ef = !0); }
    var Jt = null;
    function vm() { var l = Jt; return Jt = null, l; }
    var it = 0;
    function Za(l, t, u, a, e) { return it = 0, mm(l.child, t, u, a, e); }
    function mm(l, t, u, a, e) { for (var n = !1; l !== null;) {
        if (l.tag === 5) {
            var f = l.stateNode;
            if (a !== null) {
                var i = Pc(f);
                a.push(i), i.view && (n = !0);
            }
            else
                n || Pc(f).view && (n = !0);
            ef = !0, vd(f, it === 0 ? t : t + "_" + it, u), it++;
        }
        else
            (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && e || mm(l.child, t, u, a, e) && (n = !0));
        l = l.sibling;
    } return n; }
    function wt(l, t) { for (; l !== null;)
        l.tag === 5 ? md(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || wt(l.child, t)), l = l.sibling; }
    function nf(l) { if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null;) {
            if ((l.tag !== 22 || l.memoizedState === null) && (nf(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
                var t = l.memoizedProps;
                if (t.name == null || t.name === "auto")
                    throw Error(h(544));
                var u = t.name;
                t = nu(t.default, t.share), t !== "none" && (Za(l, u, t, null, !1) || wt(l.child, !1));
            }
            l = l.sibling;
        } }
    function gc(l, t) { if (l.tag === 30) {
        var u = l.stateNode, a = l.memoizedProps, e = eu(a, u), n = nu(a.default, u.paired ? a.share : a.enter);
        n !== "none" ? Za(l, e, n, null, !1) ? (nf(l), u.paired || t || Wa(l, a.onEnter)) : wt(l.child, !1) : nf(l);
    }
    else if ((l.subtreeFlags & 33554432) !== 0)
        for (l = l.child; l !== null;)
            gc(l, t), l = l.sibling;
    else
        nf(l); }
    function Sc(l) { if (gt !== null && gt.size !== 0) {
        var t = gt;
        if ((l.subtreeFlags & 18874368) !== 0)
            for (l = l.child; l !== null;) {
                if (l.tag !== 22 || l.memoizedState === null) {
                    if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                        var u = l.memoizedProps, a = u.name;
                        if (a != null && a !== "auto") {
                            var e = t.get(a);
                            if (e !== void 0) {
                                var n = nu(u.default, u.share);
                                if (n !== "none" && (Za(l, a, n, null, !1) ? (n = l.stateNode, e.paired = n, n.paired = e, Wa(l, u.onShare)) : wt(l.child, !1)), t.delete(a), t.size === 0)
                                    break;
                            }
                        }
                    }
                    Sc(l);
                }
                l = l.sibling;
            }
    } }
    function Tc(l) { if (l.tag === 30) {
        var t = l.memoizedProps, u = eu(t, l.stateNode), a = gt !== null ? gt.get(u) : void 0, e = nu(t.default, a !== void 0 ? t.share : t.exit);
        e !== "none" && (Za(l, u, e, null, !1) ? a !== void 0 ? (e = l.stateNode, a.paired = e, e.paired = a, gt.delete(u), Wa(l, t.onShare)) : Wa(l, t.onExit) : wt(l.child, !1)), gt !== null && Sc(l);
    }
    else if ((l.subtreeFlags & 33554432) !== 0)
        for (l = l.child; l !== null;)
            Tc(l), l = l.sibling;
    else
        gt !== null && Sc(l); }
    function dm(l) { for (l = l.child; l !== null;) {
        if (l.tag === 30) {
            var t = l.memoizedProps, u = eu(t, l.stateNode);
            t = nu(t.default, t.update), l.flags &= -5, t !== "none" && Za(l, u, t, l.memoizedState = [], !1);
        }
        else
            (l.subtreeFlags & 33554432) !== 0 && dm(l);
        l = l.sibling;
    } }
    function Ec(l) { if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null;) {
            if (l.tag !== 22 || l.memoizedState === null) {
                if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                    var t = l.stateNode;
                    t.paired !== null && (t.paired = null, wt(l.child, !1));
                }
                Ec(l);
            }
            l = l.sibling;
        } }
    function ff(l) { if (l.tag === 30)
        l.stateNode.paired = null, wt(l.child, !1), Ec(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
        for (l = l.child; l !== null;)
            ff(l), l = l.sibling;
    else
        Ec(l); }
    function ym(l) { for (l = l.child; l !== null;)
        l.tag === 30 ? wt(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && ym(l), l = l.sibling; }
    function bc(l, t, u, a, e, n, f) { for (var i = !1; t !== null;) {
        if (t.tag === 5) {
            var c = t.stateNode;
            if (n !== null && it < n.length) {
                var y = n[it], g = Pc(c);
                (y.view || g.view) && (i = !0);
                var E;
                if (E = (l.flags & 4) === 0)
                    if (g.clip)
                        E = !0;
                    else {
                        E = y.rect;
                        var m = g.rect;
                        E = E.y !== m.y || E.x !== m.x || E.height !== m.height || E.width !== m.width;
                    }
                E && (l.flags |= 4), g.abs ? g = !y.abs : (y = y.rect, g = g.rect, g = y.height !== g.height || y.width !== g.width), g && (l.flags |= 32);
            }
            else
                l.flags |= 32;
            (l.flags & 4) !== 0 && vd(c, it === 0 ? u : u + "_" + it, e), i && (l.flags & 4) !== 0 || (Jt === null && (Jt = []), Jt.push(c, it === 0 ? a : a + "_" + it, t.memoizedProps)), it++;
        }
        else
            (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? l.flags |= t.flags & 32 : bc(l, t.child, u, a, e, n, f) && (i = !0));
        t = t.sibling;
    } return i; }
    function sm(l, t) { for (l = l.child; l !== null;) {
        if (l.tag === 30) {
            var u = l.memoizedProps, a = l.stateNode, e = eu(u, a), n = nu(u.default, u.update), f;
            f = l.memoizedState, l.memoizedState = null, a = l;
            var i = l.child;
            it = 0, e = bc(a, i, e, e, n, f, !1), (l.flags & 4) !== 0 && e && Wa(l, u.onUpdate);
        }
        else
            (l.subtreeFlags & 33554432) !== 0 && sm(l);
        l = l.sibling;
    } }
    var Ql = !1, il = !1, $t = !1, zc = !1, rm = typeof WeakSet == "function" ? WeakSet : Set, jl = null, Wt = !1, Qe = !1, cf = !1, _c = !1;
    function Bs(l, t, u) { if (l = l.containerInfo, $c = ne, l = T0(l), oi(l)) {
        if ("selectionStart" in l)
            var a = { start: l.selectionStart, end: l.selectionEnd };
        else
            l: {
                a = (a = l.ownerDocument) && a.defaultView || window;
                var e = a.getSelection && a.getSelection();
                if (e && e.rangeCount !== 0) {
                    a = e.anchorNode;
                    var n = e.anchorOffset, f = e.focusNode;
                    e = e.focusOffset;
                    try {
                        a.nodeType, f.nodeType;
                    }
                    catch {
                        a = null;
                        break l;
                    }
                    var i = 0, c = -1, y = -1, g = 0, E = 0, m = l, r = null;
                    t: for (;;) {
                        for (var z; m !== a || n !== 0 && m.nodeType !== 3 || (c = i + n), m !== f || e !== 0 && m.nodeType !== 3 || (y = i + e), m.nodeType === 3 && (i += m.nodeValue.length), (z = m.firstChild) !== null;)
                            r = m, m = z;
                        for (;;) {
                            if (m === l)
                                break t;
                            if (r === a && ++g === n && (c = i), r === f && ++E === e && (y = i), (z = m.nextSibling) !== null)
                                break;
                            m = r, r = m.parentNode;
                        }
                        m = z;
                    }
                    a = c === -1 || y === -1 ? null : { start: c, end: y };
                }
                else
                    a = null;
            }
        a = a || { start: 0, end: 0 };
    }
    else
        a = null; for (Wc = { focusedElem: l, selectionRange: a }, ne = !1, u = (u & 335544064) === u, jl = t, t = u ? 9270 : 1024; jl !== null;) {
        if (l = jl, u && (a = l.deletions, a !== null))
            for (n = 0; n < a.length; n++)
                u && Tc(a[n]);
        if (l.alternate === null && (l.flags & 2) !== 0)
            u && om(l), of(u);
        else {
            if (l.tag === 22) {
                if (a = l.alternate, l.memoizedState !== null) {
                    a !== null && a.memoizedState === null && u && Tc(a), of(u);
                    continue;
                }
                else if (a !== null && a.memoizedState !== null) {
                    u && om(l), of(u);
                    continue;
                }
            }
            a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, jl = a) : (u && dm(l), of(u));
        }
    } gt = null; }
    function of(l) { for (; jl !== null;) {
        var t = jl, u = l, a = t.alternate, e = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 15: break;
            case 1:
                if ((e & 1024) !== 0 && a !== null) {
                    u = void 0, e = a.memoizedProps, a = a.memoizedState;
                    var n = t.stateNode;
                    try {
                        var f = va(t.type, e);
                        u = n.getSnapshotBeforeUpdate(f, a), n.__reactInternalSnapshotBeforeUpdate = u;
                    }
                    catch (i) {
                        vl(t, t.return, i);
                    }
                }
                break;
            case 3:
                if ((e & 1024) !== 0) {
                    if (a = t.stateNode.containerInfo, u = a.nodeType, u === 9)
                        uo(a);
                    else if (u === 1)
                        switch (a.nodeName) {
                            case "HEAD":
                            case "HTML":
                            case "BODY":
                                uo(a);
                                break;
                            default: a.textContent = "";
                        }
                }
                break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17: break;
            case 30:
                u && a !== null && (u = eu(a.memoizedProps, a.stateNode), e = t.memoizedProps, e = nu(e.default, e.update), e !== "none" && Za(a, u, e, a.memoizedState = [], !0));
                break;
            default: if ((e & 1024) !== 0)
                throw Error(h(163));
        }
        if (a = t.sibling, a !== null) {
            a.return = t.return, jl = a;
            break;
        }
        jl = t.return;
    } }
    function hm(l, t, u) { var a = u.flags; switch (u.tag) {
        case 0:
        case 11:
        case 15:
            Ft(l, u), a & 4 && Ge(5, u);
            break;
        case 1:
            if (Ft(l, u), a & 4)
                if (l = u.stateNode, t === null)
                    try {
                        l.componentDidMount();
                    }
                    catch (f) {
                        vl(u, u.return, f);
                    }
                else {
                    var e = va(u.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        l.componentDidUpdate(e, t, l.__reactInternalSnapshotBeforeUpdate);
                    }
                    catch (f) {
                        vl(u, u.return, f);
                    }
                }
            a & 64 && em(u), a & 512 && Kt(u, u.return);
            break;
        case 3:
            if (Ft(l, u), a & 64 && (l = u.updateQueue, l !== null)) {
                if (t = null, u.child !== null)
                    switch (u.child.tag) {
                        case 27:
                        case 5:
                            t = u.child.stateNode;
                            break;
                        case 1: t = u.child.stateNode;
                    }
                try {
                    w0(l, t);
                }
                catch (f) {
                    vl(u, u.return, f);
                }
            }
            break;
        case 27: t === null && a & 4 && cm(u);
        case 26:
        case 5:
            Ft(l, u), t === null && a & 4 && yc(u), a & 512 && Kt(u, u.return);
            break;
        case 12:
            Ft(l, u);
            break;
        case 31:
            Ft(l, u), a & 4 && Em(l, u);
            break;
        case 13:
            Ft(l, u), a & 4 && bm(l, u), a & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = $s.bind(null, u), U1(l, u))));
            break;
        case 22:
            if (a = u.memoizedState !== null || Ql, !a) {
                var n = t !== null && t.memoizedState !== null || il;
                t = Ql, e = il, Ql = a, (il = n) && !e ? (a = 2, (u.subtreeFlags & 8772) !== 0 && (a |= 1), Bt(l, u, a)) : Ft(l, u), Ql = t, il = e;
            }
            break;
        case 30:
            Ft(l, u), a & 512 && Kt(u, u.return);
            break;
        case 7: a & 512 && Kt(u, u.return);
        default: Ft(l, u);
    } }
    function Oc(l, t) { for (l = l.child; l !== null;)
        gm(l, t), l = l.sibling; }
    function gm(l, t) { switch (l.tag) {
        case 5:
        case 26:
            try {
                var u = l.stateNode;
                if (t) {
                    var a = u.style;
                    typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
                }
                else {
                    var e = l.stateNode, n = l.memoizedProps.style, f = n != null && n.hasOwnProperty("display") ? n.display : null;
                    e.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
                }
            }
            catch (c) {
                vl(l, l.return, c);
            }
            Ac(l, t);
            break;
        case 6:
            try {
                l.stateNode.nodeValue = t ? "" : l.memoizedProps, al = !0;
            }
            catch (c) {
                vl(l, l.return, c);
            }
            break;
        case 18:
            try {
                var i = l.stateNode;
                t ? od(i, !0) : od(l.stateNode, !1);
            }
            catch (c) {
                vl(l, l.return, c);
            }
            break;
        case 22:
        case 23:
            l.memoizedState === null && Oc(l, t);
            break;
        default: Oc(l, t);
    } }
    function Ac(l, t) { if (l.subtreeFlags & 67108864)
        for (l = l.child; l !== null;) {
            l: {
                var u = l, a = t;
                switch (u.tag) {
                    case 4:
                        gm(u, a);
                        break l;
                    case 22:
                        u.memoizedState === null && Ac(u, a);
                        break l;
                    default: Ac(u, a);
                }
            }
            l = l.sibling;
        } }
    function Sm(l) { var t = l.alternate; t !== null && (l.alternate = null, Sm(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null; }
    var bl = null, ct = !1;
    function Yt(l, t, u) { for (u = u.child; u !== null;)
        Tm(l, t, u), u = u.sibling; }
    function Tm(l, t, u) { if (dt && typeof dt.onCommitFiberUnmount == "function")
        try {
            dt.onCommitFiberUnmount(ce, u);
        }
        catch { } switch (u.tag) {
        case 26:
            il || wl(u, t), Yt(l, t, u), u.memoizedState ? u.memoizedState.count-- : u.stateNode && !il && (u = u.stateNode, u.parentNode.removeChild(u));
            break;
        case 27:
            il || wl(u, t), Xe(u);
            var a = bl, e = ct;
            Qu(u.type) && (bl = u.stateNode, ct = !1), Yt(l, t, u), _d(u.stateNode, u.type, u.memoizedProps), bl = a, ct = e;
            break;
        case 5: il || wl(u, t), Xe(u);
        case 6:
            if (u.tag === 6 && Xe(u), a = bl, e = ct, bl = null, Yt(l, t, u), bl = a, ct = e, bl !== null)
                if (ct)
                    try {
                        (bl.nodeType === 9 ? bl.body : bl.nodeName === "HTML" ? bl.ownerDocument.body : bl).removeChild(u.stateNode), al = !0;
                    }
                    catch (n) {
                        vl(u, t, n);
                    }
                else
                    try {
                        bl.removeChild(u.stateNode), al = !0;
                    }
                    catch (n) {
                        vl(u, t, n);
                    }
            break;
        case 18:
            bl !== null && (ct ? (l = bl, cd(l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, u.stateNode), fe(l)) : cd(bl, u.stateNode));
            break;
        case 4:
            a = bl, e = ct, bl = u.stateNode.containerInfo, ct = !0, Yt(l, t, u), bl = a, ct = e;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Hu(2, u, t), il || Hu(4, u, t), Yt(l, t, u);
            break;
        case 1:
            il || (wl(u, t), a = u.stateNode, typeof a.componentWillUnmount == "function" && nm(u, t, a)), Yt(l, t, u);
            break;
        case 21:
            Yt(l, t, u);
            break;
        case 22:
            il = (a = il) || u.memoizedState !== null, Yt(l, t, u), il = a;
            break;
        case 30:
            wl(u, t), Yt(l, t, u);
            break;
        case 7:
            il || wl(u, t), Yt(l, t, u);
            break;
        default: Yt(l, t, u);
    } }
    function Em(l, t) { if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
        l = l.dehydrated;
        try {
            fe(l);
        }
        catch (u) {
            vl(t, t.return, u);
        }
    } }
    function bm(l, t) { if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
        try {
            fe(l);
        }
        catch (u) {
            vl(t, t.return, u);
        } }
    function Gs(l) { switch (l.tag) {
        case 31:
        case 13:
        case 19:
            var t = l.stateNode;
            return t === null && (t = l.stateNode = new rm), t;
        case 22: return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new rm), t;
        default: throw Error(h(435, l.tag));
    } }
    function vf(l, t) { var u = Gs(l); t.forEach(function (a) { if (!u.has(a)) {
        u.add(a);
        var e = Ws.bind(null, l, a);
        a.then(e, e);
    } }); }
    function at(l, t, u) { var a = t.deletions; if (a !== null)
        for (var e = 0; e < a.length; e++) {
            var n = a[e], f = l, i = t, c = i;
            l: for (; c !== null;) {
                switch (c.tag) {
                    case 27:
                        if (Qu(c.type)) {
                            bl = c.stateNode, ct = !1;
                            break l;
                        }
                        break;
                    case 5:
                        bl = c.stateNode, ct = !1;
                        break l;
                    case 3:
                    case 4:
                        bl = c.stateNode.containerInfo, ct = !0;
                        break l;
                }
                c = c.return;
            }
            if (bl === null)
                throw Error(h(160));
            Tm(f, i, n), bl = null, ct = !1, f = n.alternate, f !== null && (f.return = null), n.return = null;
        } if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;)
            zm(t, l, u), t = t.sibling; }
    var pt = null;
    function zm(l, t, u) { var a = l.alternate, e = l.flags; switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            if (e & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
                for (var n = 0; n < a.length; n++) {
                    var f = a[n];
                    f.ref.impl = f.nextImpl;
                }
            at(t, l, u), et(l), e & 4 && (Hu(3, l, l.return), Ge(3, l), Hu(5, l, l.return));
            break;
        case 1:
            at(t, l, u), et(l), e & 512 && (il || a === null || wl(a, a.return)), e & 64 && Ql && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? t : u.concat(t))));
            break;
        case 26:
            if (n = pt, at(t, l, u), et(l), e & 512 && (il || a === null || wl(a, a.return)), e & 4)
                if (e = a !== null ? a.memoizedState : null, u = l.memoizedState, a === null)
                    if (u === null)
                        if (l.stateNode === null)
                            if (Ql)
                                l.stateNode = nd(l.type, l.memoizedProps, t.containerInfo, l);
                            else {
                                l: {
                                    t = l.type, u = l.memoizedProps, e = n.ownerDocument || n;
                                    t: switch (t) {
                                        case "title":
                                            a = e.getElementsByTagName("title")[0], (!a || a[me] || a[xl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = e.createElement(t), e.head.insertBefore(a, e.querySelector("head > title"))), $l(a, t, u), a[xl] = l, Gl(a), t = a;
                                            break l;
                                        case "link":
                                            if (n = Ud("link", "href", e).get(t + (u.href || ""))) {
                                                for (f = 0; f < n.length; f++)
                                                    if (a = n[f], a.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && a.getAttribute("rel") === (u.rel == null ? null : u.rel) && a.getAttribute("title") === (u.title == null ? null : u.title) && a.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                                                        n.splice(f, 1);
                                                        break t;
                                                    }
                                            }
                                            a = e.createElement(t), $l(a, t, u), e.head.appendChild(a);
                                            break;
                                        case "meta":
                                            if (n = Ud("meta", "content", e).get(t + (u.content || ""))) {
                                                for (f = 0; f < n.length; f++)
                                                    if (a = n[f], a.getAttribute("content") === (u.content == null ? null : "" + u.content) && a.getAttribute("name") === (u.name == null ? null : u.name) && a.getAttribute("property") === (u.property == null ? null : u.property) && a.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && a.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                                                        n.splice(f, 1);
                                                        break t;
                                                    }
                                            }
                                            a = e.createElement(t), $l(a, t, u), e.head.appendChild(a);
                                            break;
                                        default: throw Error(h(468, t));
                                    }
                                    a[xl] = l, Gl(a), t = a;
                                }
                                l.stateNode = t;
                            }
                        else
                            Ql || oo(n, l.type, l.stateNode);
                    else
                        l.stateNode = Md(n, u, l.memoizedProps);
                else
                    e !== u ? (e === null ? (t = a.stateNode, t === null || il || t.parentNode.removeChild(t)) : e.count--, u === null ? Ql || oo(n, l.type, l.stateNode) : Md(n, u, l.memoizedProps)) : u === null && l.stateNode !== null && sc(l, l.memoizedProps, a.memoizedProps);
            break;
        case 27:
            at(t, l, u), et(l), e & 512 && (il || a === null || wl(a, a.return)), a !== null && e & 4 && sc(l, l.memoizedProps, a.memoizedProps);
            break;
        case 5:
            if (n = $t, $t = !1, at(t, l, u), $t = n, et(l), e & 512 && (il || a === null || wl(a, a.return)), l.flags & 32) {
                t = l.stateNode;
                try {
                    _a(t, ""), al = !0;
                }
                catch (g) {
                    vl(l, l.return, g);
                }
            }
            e & 4 && l.stateNode != null && (t = l.memoizedProps, sc(l, t, a !== null ? a.memoizedProps : t)), e & 1024 && (zc = !0);
            break;
        case 6:
            if (at(t, l, u), et(l), e & 4) {
                if (l.stateNode === null)
                    throw Error(h(162));
                t = l.memoizedProps, u = l.stateNode;
                try {
                    u.nodeValue = t, al = !0;
                }
                catch (g) {
                    vl(l, l.return, g);
                }
            }
            break;
        case 3:
            if (al = !1, Af = null, n = pt, pt = $e(t.containerInfo), at(t, l, u), pt = n, et(l), e & 4 && a !== null && a.memoizedState.isDehydrated)
                try {
                    fe(t.containerInfo);
                }
                catch (g) {
                    vl(l, l.return, g);
                }
            zc && (zc = !1, _m(l)), al = !1;
            break;
        case 4:
            e = $t, $t = Ql, a = xo(), n = pt, pt = $e(l.stateNode.containerInfo), at(t, l, u), et(l), pt = n, al && Qe && (cf = !0), al = a, $t = e;
            break;
        case 12:
            at(t, l, u), et(l);
            break;
        case 31:
            at(t, l, u), et(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vf(l, t)));
            break;
        case 13:
            at(t, l, u), et(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yf = mt()), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vf(l, t)));
            break;
        case 22:
            n = l.memoizedState !== null, f = a !== null && a.memoizedState !== null;
            var i = Ql, c = il, y = $t;
            Ql = i || n, $t = y || n, il = c || f, at(t, l, u), il = c, $t = y, Ql = i, et(l), e & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || f || Ql || il || (t = f || il, u = Ql, a = il, Ql = n || Ql, il = t, qu(l, 2), Ql = u, il = a), !n && $t || Oc(l, n)), e & 4 && (t = l.updateQueue, t !== null && (u = t.retryQueue, u !== null && (t.retryQueue = null, vf(l, u))));
            break;
        case 19:
            at(t, l, u), et(l), e & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, vf(l, t)));
            break;
        case 30:
            e & 512 && (il || a === null || wl(a, a.return)), e = xo(), n = Qe, f = (u & 335544064) === u, i = l.memoizedProps, Qe = f && nu(i.default, i.update) !== "none", at(t, l, u), et(l), f && a !== null && al && (l.flags |= 4), Qe = n, al = e;
            break;
        case 21: break;
        case 7: e & 512 && (il || a === null || wl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
        default: at(t, l, u), et(l);
    } }
    function et(l) { var t = l.flags; if (t & 2) {
        try {
            for (var u, a = l.return; a !== null;) {
                if (im(a)) {
                    u = a;
                    break;
                }
                a = a.return;
            }
            a = null;
            for (var e = l.return; e !== null;) {
                if (dc(e)) {
                    var n = e.stateNode;
                    a === null ? a = [n] : a.push(n);
                }
                if (mc(e))
                    break;
                e = e.return;
            }
            var f = a;
            if (u == null)
                throw Error(h(160));
            switch (u.tag) {
                case 27:
                    var i = u.stateNode, c = rc(l);
                    af(l, c, i, f);
                    break;
                case 5:
                    var y = u.stateNode;
                    u.flags & 32 && (_a(y, ""), u.flags &= -33);
                    var g = rc(l);
                    af(l, g, y, f);
                    break;
                case 3:
                case 4:
                    var E = u.stateNode.containerInfo, m = rc(l);
                    hc(l, m, E, f);
                    break;
                default: throw Error(h(161));
            }
        }
        catch (r) {
            vl(l, l.return, r);
        }
        l.flags &= -3;
    } t & 4096 && (l.flags &= -4097); }
    function _m(l) { if (l.subtreeFlags & 1024)
        for (l = l.child; l !== null;) {
            var t = l;
            _m(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ne = !0, t.reset(), ne = !1), l = l.sibling;
        } }
    function Va(l, t) { if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null;)
            Om(t, l), t = t.sibling;
    else
        sm(t); }
    function Om(l, t) { var u = l.alternate; if (u === null)
        gc(l, !1);
    else
        switch (l.tag) {
            case 3:
                if (_c = Wt = !1, vm(), Va(t, l), !Wt && !cf) {
                    if (l = Jt, l !== null)
                        for (var a = 0; a < l.length; a += 3) {
                            u = l[a];
                            var e = l[a + 1];
                            md(u, l[a + 2]), u = u.ownerDocument.documentElement, u !== null && u.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(" + e + ")" });
                        }
                    l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate({ opacity: [0, 0], pointerEvents: ["none", "none"] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" }), l.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: "forwards", pseudoElement: "::view-transition" })), _c = !0;
                }
                Jt = null;
                break;
            case 5:
                Va(t, l);
                break;
            case 4:
                a = Wt, Wt = !1, Va(t, l), Wt && (cf = !0), Wt = a;
                break;
            case 22:
                l.memoizedState === null && (u.memoizedState !== null ? gc(l, !1) : Va(t, l));
                break;
            case 30:
                a = Wt, e = vm(), Wt = !1, Va(t, l), Wt && (l.flags |= 4);
                var n = l.memoizedProps, f = l.stateNode;
                t = eu(n, f), f = eu(u.memoizedProps, f);
                var i = nu(n.default, n.update);
                i === "none" ? t = !1 : (n = u.memoizedState, u.memoizedState = null, u = l.child, it = 0, t = bc(l, u, t, f, i, n, !0), it !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Wa(l, l.memoizedProps.onUpdate), Jt = e) : e !== null && (e.push.apply(e, Jt), Jt = e), Wt = (l.flags & 32) !== 0 ? !0 : a;
                break;
            default: Va(t, l);
        } }
    function Ft(l, t) { if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;)
            hm(l, t.alternate, t), t = t.sibling; }
    function qu(l, t) { for (l = l.child; l !== null;) {
        var u = l, a = t;
        switch (u.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Hu(4, u, u.return), qu(u, a);
                break;
            case 1:
                wl(u, u.return);
                var e = u.stateNode;
                typeof e.componentWillUnmount == "function" && nm(u, u.return, e), qu(u, a);
                break;
            case 27: (a & 2) !== 0 && _d(u.stateNode, u.type, u.memoizedProps);
            case 5:
                wl(u, u.return), u.tag !== 5 && u.tag !== 27 || Xe(u), qu(u, a);
                break;
            case 6:
                Xe(u);
                break;
            case 26:
                wl(u, u.return), e = u.stateNode, u.memoizedState !== null || e === null || il || e.parentNode.removeChild(e), qu(u, a);
                break;
            case 22:
                u.memoizedState === null && qu(u, a);
                break;
            case 30:
                wl(u, u.return), qu(u, a);
                break;
            case 7: wl(u, u.return);
            default: qu(u, a);
        }
        l = l.sibling;
    } }
    function Bt(l, t, u) { for (u = (t.subtreeFlags & 8772) !== 0 ? u : u & -2, t = t.child; t !== null;) {
        var a = t.alternate, e = l, n = t, f = n.flags, i = (u & 1) !== 0;
        switch (n.tag) {
            case 0:
            case 11:
            case 15:
                Bt(e, n, u), Ge(4, n);
                break;
            case 1:
                if (Bt(e, n, u), a = n, e = a.stateNode, typeof e.componentDidMount == "function")
                    try {
                        e.componentDidMount();
                    }
                    catch (g) {
                        vl(a, a.return, g);
                    }
                if (a = n, e = a.updateQueue, e !== null) {
                    var c = a.stateNode;
                    try {
                        var y = e.shared.hiddenCallbacks;
                        if (y !== null)
                            for (e.shared.hiddenCallbacks = null, e = 0; e < y.length; e++)
                                J0(y[e], c);
                    }
                    catch (g) {
                        vl(a, a.return, g);
                    }
                }
                i && f & 64 && em(n), Kt(n, n.return);
                break;
            case 27: (u & 2) !== 0 && cm(n);
            case 5:
                n.tag !== 5 && n.tag !== 27 || fm(n), Bt(e, n, u), i && a === null && f & 4 && yc(n), Kt(n, n.return);
                break;
            case 6:
                fm(n);
                break;
            case 26:
                c = n.stateNode, n.memoizedState !== null || c === null || Ql || oo($e(c.ownerDocument), n.type, c), Bt(e, n, u), i && a === null && f & 4 && yc(n), Kt(n, n.return);
                break;
            case 12:
                Bt(e, n, u);
                break;
            case 31:
                Bt(e, n, u), i && f & 4 && Em(e, n);
                break;
            case 13:
                Bt(e, n, u), i && f & 4 && bm(e, n);
                break;
            case 22:
                n.memoizedState === null && Bt(e, n, u), Kt(n, n.return);
                break;
            case 30:
                Bt(e, n, u), Kt(n, n.return);
                break;
            case 7: Kt(n, n.return);
            default: Bt(e, n, u);
        }
        t = t.sibling;
    } }
    function Nc(l, t) { var u = null; l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Oe(u)); }
    function Dc(l, t) { l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Oe(l)); }
    function Ut(l, t, u, a) { var e = (u & 335544064) === u; if (t.subtreeFlags & (e ? 10262 : 10256))
        for (t = t.child; t !== null;)
            Am(l, t, u, a), t = t.sibling;
    else
        e && ym(t); }
    function Am(l, t, u, a) { var e = (u & 335544064) === u; e && t.alternate === null && t.return !== null && t.return.alternate !== null && ff(t); var n = t.flags; switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Ut(l, t, u, a), n & 2048 && Ge(9, t);
            break;
        case 1:
            Ut(l, t, u, a);
            break;
        case 3:
            Ut(l, t, u, a), e && _c && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Oe(n)));
            break;
        case 12:
            if (n & 2048) {
                Ut(l, t, u, a), n = t.stateNode;
                try {
                    var f = t.memoizedProps, i = f.id, c = f.onPostCommit;
                    typeof c == "function" && c(i, t.alternate === null ? "mount" : "update", n.passiveEffectDuration, -0);
                }
                catch (y) {
                    vl(t, t.return, y);
                }
            }
            else
                Ut(l, t, u, a);
            break;
        case 31:
            Ut(l, t, u, a);
            break;
        case 13:
            Ut(l, t, u, a);
            break;
        case 23: break;
        case 22:
            f = t.stateNode, i = t.alternate, t.memoizedState !== null ? (e && i !== null && i.memoizedState === null && ff(i), f._visibility & 2 ? Ut(l, t, u, a) : je(l, t)) : (e && i !== null && i.memoizedState !== null && ff(t), f._visibility & 2 ? Ut(l, t, u, a) : (f._visibility |= 2, xa(l, t, u, a, (t.subtreeFlags & 10256) !== 0 || !1))), n & 2048 && Nc(i, t);
            break;
        case 24:
            Ut(l, t, u, a), n & 2048 && Dc(t.alternate, t);
            break;
        case 30:
            e && (n = t.alternate, n !== null && (wt(n.child, !0), wt(t.child, !0))), Ut(l, t, u, a);
            break;
        default: Ut(l, t, u, a);
    } }
    function xa(l, t, u, a, e) { for (e = e && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null;) {
        var n = l, f = t, i = u, c = a, y = f.flags;
        switch (f.tag) {
            case 0:
            case 11:
            case 15:
                xa(n, f, i, c, e), Ge(8, f);
                break;
            case 23: break;
            case 22:
                var g = f.stateNode;
                f.memoizedState !== null ? g._visibility & 2 ? xa(n, f, i, c, e) : je(n, f) : (g._visibility |= 2, xa(n, f, i, c, e)), e && y & 2048 && Nc(f.alternate, f);
                break;
            case 24:
                xa(n, f, i, c, e), e && y & 2048 && Dc(f.alternate, f);
                break;
            default: xa(n, f, i, c, e);
        }
        t = t.sibling;
    } }
    function je(l, t) { if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
            var u = l, a = t, e = a.flags;
            switch (a.tag) {
                case 22:
                    je(u, a), e & 2048 && Nc(a.alternate, a);
                    break;
                case 24:
                    je(u, a), e & 2048 && Dc(a.alternate, a);
                    break;
                default: je(u, a);
            }
            t = t.sibling;
        } }
    var ma = 8192;
    function da(l, t, u) { if (l.subtreeFlags & ma)
        for (l = l.child; l !== null;)
            Nm(l, t, u), l = l.sibling; }
    function Nm(l, t, u) { switch (l.tag) {
        case 26:
            da(l, t, u), l.flags & ma && (l.memoizedState !== null ? x1(u, pt, l.memoizedState, l.memoizedProps) : (l = l.stateNode, (t & 335544128) === t && qd(u, l)));
            break;
        case 5:
            da(l, t, u), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && qd(u, l));
            break;
        case 3:
        case 4:
            var a = pt;
            pt = $e(l.stateNode.containerInfo), da(l, t, u), pt = a;
            break;
        case 22:
            l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, da(l, t, u), ma = a) : da(l, t, u));
            break;
        case 30:
            if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
                var e = l.stateNode;
                e.paired = null, gt === null && (gt = new Map), gt.set(a, e);
            }
            da(l, t, u);
            break;
        default: da(l, t, u);
    } }
    function Dm(l) { var t = l.alternate; if (t !== null && (l = t.child, l !== null)) {
        t.child = null;
        do
            t = l.sibling, l.sibling = null, l = t;
        while (l !== null);
    } }
    function Ze(l) { var t = l.deletions; if ((l.flags & 16) !== 0) {
        if (t !== null)
            for (var u = 0; u < t.length; u++) {
                var a = t[u];
                jl = a, Um(a, l);
            }
        Dm(l);
    } if (l.subtreeFlags & 10256)
        for (l = l.child; l !== null;)
            Mm(l), l = l.sibling; }
    function Mm(l) { switch (l.tag) {
        case 0:
        case 11:
        case 15:
            Ze(l), l.flags & 2048 && Hu(9, l, l.return);
            break;
        case 3:
            Ze(l);
            break;
        case 12:
            Ze(l);
            break;
        case 22:
            var t = l.stateNode;
            l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, mf(l)) : Ze(l);
            break;
        default: Ze(l);
    } }
    function mf(l) { var t = l.deletions; if ((l.flags & 16) !== 0) {
        if (t !== null)
            for (var u = 0; u < t.length; u++) {
                var a = t[u];
                jl = a, Um(a, l);
            }
        Dm(l);
    } for (l = l.child; l !== null;) {
        switch (t = l, t.tag) {
            case 0:
            case 11:
            case 15:
                Hu(8, t, t.return), mf(t);
                break;
            case 22:
                u = t.stateNode, u._visibility & 2 && (u._visibility &= -3, mf(t));
                break;
            default: mf(t);
        }
        l = l.sibling;
    } }
    function Um(l, t) { for (; jl !== null;) {
        var u = jl;
        switch (u.tag) {
            case 0:
            case 11:
            case 15:
                Hu(8, u, t);
                break;
            case 23:
            case 22:
                if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
                    var a = u.memoizedState.cachePool.pool;
                    a != null && a.refCount++;
                }
                break;
            case 24: Oe(u.memoizedState.cache);
        }
        if (a = u.child, a !== null)
            a.return = u, jl = a;
        else
            l: for (u = l; jl !== null;) {
                a = jl;
                var e = a.sibling, n = a.return;
                if (Sm(a), a === u) {
                    jl = null;
                    break l;
                }
                if (e !== null) {
                    e.return = n, jl = e;
                    break l;
                }
                jl = n;
            }
    } }
    var Xs = { getCacheForType: function (l) { var t = Ll(Ul), u = t.data.get(l); return u === void 0 && (u = l(), t.data.set(l, u)), u; }, cacheSignal: function () { return Ll(Ul).controller.signal; } }, Qs = typeof WeakMap == "function" ? WeakMap : Map, nl = 0, rl = null, w = null, W = 0, ol = 0, St = null, Yu = !1, La = !1, Mc = !1, su = 0, Nl = 0, pu = 0, ya = 0, df = 0, Tt = 0, Ka = 0, Ve = null, ot = null, Uc = !1, yf = 0, Cm = 0, sf = 1 / 0, rf = null, Bu = null, zl = 0, Gt = null, sa = null, kt = 0, Cc = 0, Rc = null, Rm = null, Ja = null, wa = null, $a = null, xe = 0, hf = null;
    function Et() { return (nl & 2) !== 0 && W !== 0 ? W & -W : M.T !== null ? Zc() : Yo(); }
    function Hm() { if (Tt === 0)
        if ((W & 536870912) === 0 || J) {
            var l = on;
            on <<= 1, (on & 3932160) === 0 && (on = 262144), Tt = l;
        }
        else
            Tt = 536870912; return l = Kl.current, l !== null && (l.flags |= 32), Tt; }
    function Wa(l, t) { if (t != null) {
        var u = l.stateNode, a = u.ref;
        a === null && (a = u.ref = dd(eu(l.memoizedProps, u))), wa === null && (wa = []), wa.push(t.bind(null, a));
    } }
    function vt(l, t, u) { (l === rl && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null) && (Fa(l, 0), Gu(l, W, Tt, !1)), ve(l, u), ((nl & 2) === 0 || l !== rl) && (l === rl && ((nl & 2) === 0 && (ya |= u), Nl === 4 && Gu(l, W, Tt, !1)), It(l)); }
    function qm(l, t, u) { if ((nl & 6) !== 0)
        throw Error(h(327)); var a = !u && (t & 127) === 0 && (t & l.expiredLanes) === 0 || oe(l, t), e = a ? Vs(l, t) : qc(l, t, !0), n = a; do {
        if (e === 0) {
            La && !a && Gu(l, t, 0, !1);
            break;
        }
        else {
            if (u = l.current.alternate, n && !js(u)) {
                e = qc(l, t, !1), n = !1;
                continue;
            }
            if (e === 2) {
                if (n = t, l.errorRecoveryDisabledLanes & n)
                    var f = 0;
                else
                    f = l.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
                if (f !== 0) {
                    t = f;
                    l: {
                        var i = l;
                        e = Ve;
                        var c = i.current.memoizedState.isDehydrated;
                        if (c && (Fa(i, f).flags |= 256), f = qc(i, f, !1), f !== 2 && f !== 6) {
                            if (Mc && !c) {
                                i.errorRecoveryDisabledLanes |= n, ya |= n, e = 4;
                                break l;
                            }
                            n = ot, ot = e, n !== null && (ot === null ? ot = n : ot.push.apply(ot, n));
                        }
                        e = f;
                    }
                    if (n = !1, e !== 2)
                        continue;
                }
            }
            if (e === 1) {
                Fa(l, 0), Gu(l, t, 0, !0);
                break;
            }
            l: {
                switch (a = l, n = e, n) {
                    case 0:
                    case 1: throw Error(h(345));
                    case 4: if ((t & 4194048) !== t && (t & 62914560) !== t)
                        break;
                    case 6:
                        Gu(a, t, Tt, !Yu);
                        break l;
                    case 2:
                        ot = null;
                        break;
                    case 3:
                    case 5: break;
                    default: throw Error(h(329));
                }
                if ((t & 62914560) === t && (e = yf + 300 - mt(), 10 < e)) {
                    if (Gu(a, t, Tt, !Yu), mn(a, 0, !0) !== 0)
                        break l;
                    kt = t, a.timeoutHandle = Ic(Ym.bind(null, a, u, ot, rf, Uc, t, Tt, ya, Ka, Yu, n, "Throttled", -0, 0), e);
                    break l;
                }
                Ym(a, u, ot, rf, Uc, t, Tt, ya, Ka, Yu, n, null, -0, 0);
            }
        }
        break;
    } while (!0); It(l); }
    function Ym(l, t, u, a, e, n, f, i, c, y, g, E, m, r) { l.timeoutHandle = -1; var z = t.subtreeFlags, D = (n & 335544064) === n; if (E = null, (D || z & 8192 || (z & 16785408) === 16785408) && (E = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: !0, waitingForViewTransition: !1, unsuspend: Vt }, gt = null, Nm(t, n, E), D && (z = E, D = l.containerInfo, D = (D.nodeType === 9 ? D : D.ownerDocument).__reactViewTransition, D != null && (z.count++, z.waitingForViewTransition = !0, z = ke.bind(z), D.finished.then(z, z))), z = (n & 62914560) === n ? yf - mt() : (n & 4194048) === n ? Cm - mt() : 0, z = L1(E, z), z !== null)) {
        kt = n, l.cancelPendingCommit = z(Vm.bind(null, l, t, n, u, a, e, f, i, c, y, g, E, null, m, r)), Gu(l, n, f, !y);
        return;
    } Vm(l, t, n, u, a, e, f, i, c, y, g, E); }
    function js(l) { for (var t = l;;) {
        var u = t.tag;
        if ((u === 0 || u === 11 || u === 15) && t.flags & 16384 && (u = t.updateQueue, u !== null && (u = u.stores, u !== null)))
            for (var a = 0; a < u.length; a++) {
                var e = u[a], n = e.getSnapshot;
                e = e.value;
                try {
                    if (!rt(n(), e))
                        return !1;
                }
                catch {
                    return !1;
                }
            }
        if (u = t.child, t.subtreeFlags & 16384 && u !== null)
            u.return = t, t = u;
        else {
            if (t === l)
                break;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === l)
                    return !0;
                t = t.return;
            }
            t.sibling.return = t.return, t = t.sibling;
        }
    } return !0; }
    function Gu(l, t, u, a) { t = Uo(l, t), t &= ~df, t &= ~ya, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes; for (var e = t; 0 < e;) {
        var n = 31 - yt(e), f = 1 << n;
        a[n] = -1, e &= ~f;
    } u !== 0 && Ro(l, u, t); }
    function gf() { return (nl & 6) === 0 ? (Le(0), !1) : !0; }
    function Hc() { if (w !== null) {
        if (ol === 0)
            var l = w.return;
        else
            l = w, cu = ta = null, ji(l), Ba = null, De = 0, l = w;
        for (; l !== null;)
            am(l.alternate, l), l = l.return;
        w = null;
    } }
    function Fa(l, t) { var u = l.timeoutHandle; return u !== -1 && (l.timeoutHandle = -1, v1(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), kt = 0, Hc(), rl = l, w = u = fu(l.current, null), W = t, ol = 0, St = null, Yu = !1, La = oe(l, t), Mc = !1, Ka = Tt = df = ya = pu = Nl = 0, ot = Ve = null, Uc = !1, su = Uo(l, t), On(), u; }
    function pm(l, t) { Z = null, M.H = Wn, t === pa || t === pn ? (t = V0(), ol = 3) : t === Di ? (t = V0(), ol = 4) : ol = t === tc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, St = t, w === null && (Nl = 1, Fn(l, At(t, l.current))); }
    function Bm() { var l = Kl.current; return l === null ? !0 : (W & 4194048) === W ? kl === null : (W & 62914560) === W || (W & 536870912) !== 0 ? l === kl : !1; }
    function Gm() { var l = M.H; return M.H = Wn, l === null ? Wn : l; }
    function Xm() { var l = M.A; return M.A = Xs, l; }
    function Sf() { Nl = 4, Yu || (W & 4194048) !== W && Kl.current !== null || (La = !0), (pu & 134217727) === 0 && (ya & 134217727) === 0 || rl === null || Gu(rl, W, Tt, !1); }
    function qc(l, t, u) { var a = nl; nl |= 2; var e = Gm(), n = Xm(); (rl !== l || W !== t) && (rf = null, Fa(l, t)), t = !1; var f = Nl; l: do
        try {
            if (ol !== 0 && w !== null) {
                var i = w, c = St;
                switch (ol) {
                    case 8:
                        Hc(), f = 6;
                        break l;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        Kl.current === null && (t = !0);
                        var y = ol;
                        if (ol = 0, St = null, ka(l, i, c, y), u && La) {
                            f = 0;
                            break l;
                        }
                        break;
                    default: y = ol, ol = 0, St = null, ka(l, i, c, y);
                }
            }
            Zs(), f = Nl;
            break;
        }
        catch (g) {
            pm(l, g);
        }
    while (!0); return t && l.shellSuspendCounter++, cu = ta = null, nl = a, M.H = e, M.A = n, w === null && (rl = null, W = 0, On()), f; }
    function Zs() { for (; w !== null;)
        Qm(w); }
    function Vs(l, t) { var u = nl; nl |= 2; var a = Gm(), e = Xm(); rl !== l || W !== t ? (rf = null, sf = mt() + 500, Fa(l, t)) : La = oe(l, t); l: do
        try {
            if (ol !== 0 && w !== null) {
                t = w;
                var n = St;
                t: switch (ol) {
                    case 1:
                        ol = 0, St = null, ka(l, t, n, 1);
                        break;
                    case 2:
                    case 9:
                        if (j0(n)) {
                            ol = 0, St = null, jm(t);
                            break;
                        }
                        t = function () { ol !== 2 && ol !== 9 || rl !== l || (ol = 7), It(l); }, n.then(t, t);
                        break l;
                    case 3:
                        ol = 7;
                        break l;
                    case 4:
                        ol = 5;
                        break l;
                    case 7:
                        j0(n) ? (ol = 0, St = null, jm(t)) : (ol = 0, St = null, ka(l, t, n, 7));
                        break;
                    case 5:
                        var f = null;
                        switch (w.tag) {
                            case 26: f = w.memoizedState;
                            case 5:
                            case 27:
                                var i = w;
                                if (f ? Rd(f) : i.stateNode.complete) {
                                    ol = 0, St = null;
                                    var c = i.sibling;
                                    if (c !== null)
                                        w = c;
                                    else {
                                        var y = i.return;
                                        y !== null ? (w = y, Tf(y)) : w = null;
                                    }
                                    break t;
                                }
                        }
                        ol = 0, St = null, ka(l, t, n, 5);
                        break;
                    case 6:
                        ol = 0, St = null, ka(l, t, n, 6);
                        break;
                    case 8:
                        Hc(), Nl = 6;
                        break l;
                    default: throw Error(h(462));
                }
            }
            xs();
            break;
        }
        catch (g) {
            pm(l, g);
        }
    while (!0); return cu = ta = null, M.H = a, M.A = e, nl = u, w !== null ? 0 : (rl = null, W = 0, On(), Nl); }
    function xs() { for (; w !== null && !fy();)
        Qm(w); }
    function Qm(l) { var t = tm(l.alternate, l, su); l.memoizedProps = l.pendingProps, t === null ? Tf(l) : w = t; }
    function jm(l) { var t = l, u = t.alternate; switch (t.tag) {
        case 15:
        case 0:
            t = $v(u, t, t.pendingProps, t.type, void 0, W);
            break;
        case 11:
            t = $v(u, t, t.pendingProps, t.type.render, t.ref, W);
            break;
        case 5:
            ji(t);
            var a = t;
            a === Xl && (J ? (Cn(a), a.tag === 5 && a.stateNode != null && (gl = a.stateNode)) : (Cn(a), J = !0));
        default: am(u, t), t = w = U0(t, su), t = tm(u, t, su);
    } l.memoizedProps = l.pendingProps, t === null ? Tf(l) : w = t; }
    function ka(l, t, u, a) { cu = ta = null, ji(t), Ba = null, De = 0; var e = t.return; try {
        if (Cs(l, e, t, u, W)) {
            Nl = 1, Fn(l, At(u, l.current)), w = null;
            return;
        }
    }
    catch (n) {
        if (e !== null)
            throw w = e, n;
        Nl = 1, Fn(l, At(u, l.current)), w = null;
        return;
    } t.flags & 32768 ? (J || a === 1 ? l = !0 : La || (W & 536870912) !== 0 ? l = !1 : (Yu = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Zm(t, l)) : Tf(t); }
    function Tf(l) { var t = l; do {
        if ((t.flags & 32768) !== 0) {
            Zm(t, Yu);
            return;
        }
        l = t.return;
        var u = Ys(t.alternate, t, su);
        if (u !== null) {
            w = u;
            return;
        }
        if (t = t.sibling, t !== null) {
            w = t;
            return;
        }
        w = t = l;
    } while (t !== null); Nl === 0 && (Nl = 5); }
    function Zm(l, t) { do {
        var u = ps(l.alternate, l);
        if (u !== null) {
            u.flags &= 32767, w = u;
            return;
        }
        if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !t && (l = l.sibling, l !== null)) {
            w = l;
            return;
        }
        w = l = u;
    } while (l !== null); Nl = 6, w = null; }
    function Vm(l, t, u, a, e, n, f, i, c, y, g, E) { l.cancelPendingCommit = null; do
        Ef();
    while (zl !== 0); if ((nl & 6) !== 0)
        throw Error(h(327)); if (t !== null) {
        if (t === l.current)
            throw Error(h(177));
        l === rl && (w = rl = null, W = 0), sa = t, Gt = l, kt = u, Rc = e, Rm = a, Ls(l, t, u, f, i, c, E);
    } }
    function Ls(l, t, u, a, e, n, f) { var i = t.lanes | t.childLanes; if (Cc = i, i |= si, hy(l, u, i, a, e, n), wa = null, (u & 335544064) === u ? ($a = Ss(l), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Fs(fn, function () { return Gc(), null; })) : (l.callbackNode = null, l.callbackPriority = 0), ef = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = M.T, M.T = null, e = X.p, X.p = 2, n = nl, nl |= 4;
        try {
            Bs(l, t, u);
        }
        finally {
            nl = n, X.p = e, M.T = a;
        }
    } zl = 1, ef ? Ja = h1(f, l.containerInfo, $a, Yc, pc, Js, Bc, Gc, Ks) : (Yc(), pc(), Bc()); }
    function Ks(l) { if (zl !== 0) {
        var t = Gt.onRecoverableError;
        t(l, { componentStack: null });
    } }
    function Js() { zl === 3 && (zl = 0, Om(sa, Gt), zl = 4); }
    function Yc() { if (zl === 1) {
        zl = 0;
        var l = Gt, t = sa, u = kt, a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
            a = M.T, M.T = null;
            var e = X.p;
            X.p = 2;
            var n = nl;
            nl |= 4;
            try {
                Qe = cf = !1, zm(t, l, u), u = Wc;
                var f = T0(l.containerInfo), i = u.focusedElem, c = u.selectionRange;
                if (f !== i && i && i.ownerDocument && S0(i.ownerDocument.documentElement, i)) {
                    if (c !== null && oi(i)) {
                        var y = c.start, g = c.end;
                        if (g === void 0 && (g = y), "selectionStart" in i)
                            i.selectionStart = y, i.selectionEnd = Math.min(g, i.value.length);
                        else {
                            var E = i.ownerDocument || document, m = E && E.defaultView || window;
                            if (m.getSelection) {
                                var r = m.getSelection(), z = i.textContent.length, D = Math.min(c.start, z), V = c.end === void 0 ? D : Math.min(c.end, z);
                                !r.extend && D > V && (f = V, V = D, D = f);
                                var d = g0(i, D), o = g0(i, V);
                                if (d && o && (r.rangeCount !== 1 || r.anchorNode !== d.node || r.anchorOffset !== d.offset || r.focusNode !== o.node || r.focusOffset !== o.offset)) {
                                    var s = E.createRange();
                                    s.setStart(d.node, d.offset), r.removeAllRanges(), D > V ? (r.addRange(s), r.extend(o.node, o.offset)) : (s.setEnd(o.node, o.offset), r.addRange(s));
                                }
                            }
                        }
                    }
                    for (E = [], r = i; r = r.parentNode;)
                        r.nodeType === 1 && E.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
                    for (typeof i.focus == "function" && i.focus(), i = 0; i < E.length; i++) {
                        var T = E[i];
                        T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
                    }
                }
                ne = !!$c, Wc = $c = null;
            }
            finally {
                nl = n, X.p = e, M.T = a;
            }
        }
        l.current = t, zl = 2;
    } }
    function pc() { if (zl === 2) {
        zl = 0;
        var l = Gt, t = sa, u = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || u) {
            u = M.T, M.T = null;
            var a = X.p;
            X.p = 2;
            var e = nl;
            nl |= 4;
            try {
                hm(l, t.alternate, t);
            }
            finally {
                nl = e, X.p = a, M.T = u;
            }
        }
        zl = 3;
    } }
    function Bc() { if (zl === 4 || zl === 3) {
        zl = 0;
        var l = Ja;
        Ja = null, iy();
        var t = Gt, u = sa, a = kt, e = Rm, n = (a & 335544064) === a ? 10262 : 10256;
        if ((u.subtreeFlags & n) !== 0 || (u.flags & n) !== 0 ? zl = 5 : (zl = 0, sa = Gt = null, xm(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Bu = null), Kf(a), u = u.stateNode, dt && typeof dt.onCommitFiberRoot == "function")
            try {
                dt.onCommitFiberRoot(ce, u, void 0, (u.current.flags & 128) === 128);
            }
            catch { }
        if (e !== null) {
            u = M.T, n = X.p, X.p = 2, M.T = null;
            try {
                for (var f = t.onRecoverableError, i = 0; i < e.length; i++) {
                    var c = e[i];
                    f(c.value, { componentStack: c.stack });
                }
            }
            finally {
                M.T = u, X.p = n;
            }
        }
        if (e = wa, f = $a, $a = null, e !== null && (wa = null, f === null && (f = []), l !== null))
            for (c = 0; c < e.length; c++)
                u = (0, e[c])(f), u !== void 0 && l.finished.finally(u);
        (kt & 3) !== 0 && Ef(), It(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === hf ? xe++ : (xe = 0, hf = t) : (xe = 0, hf = null), Le(0);
    } }
    function xm(l, t) { (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Oe(t))); }
    function Ef() { return Ja !== null && (Ja.skipTransition(), Ja = null), Yc(), pc(), Bc(), Gc(); }
    function Gc() { if (zl !== 5)
        return !1; var l = Gt, t = Cc; Cc = 0; var u = Kf(kt), a = M.T, e = X.p; try {
        X.p = 32 > u ? 32 : u, M.T = null, u = Rc, Rc = null;
        var n = Gt, f = kt;
        if (zl = 0, sa = Gt = null, kt = 0, (nl & 6) !== 0)
            throw Error(h(331));
        var i = nl;
        if (nl |= 4, Mm(n.current), Am(n, n.current, f, u), nl = i, Le(0, !1), dt && typeof dt.onPostCommitFiberRoot == "function")
            try {
                dt.onPostCommitFiberRoot(ce, n);
            }
            catch { }
        return !0;
    }
    finally {
        X.p = e, M.T = a, xm(l, t);
    } }
    function Lm(l, t, u) { t = At(u, t), t = lc(l.stateNode, t, 2), l = Mu(l, t, 2), l !== null && (ve(l, 2), It(l)); }
    function vl(l, t, u) { if (l.tag === 3)
        Lm(l, l, u);
    else
        for (; t !== null;) {
            if (t.tag === 3) {
                Lm(t, l, u);
                break;
            }
            else if (t.tag === 1) {
                var a = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Bu === null || !Bu.has(a))) {
                    l = At(u, l), u = jv(2), a = Mu(t, u, 2), a !== null && (Zv(u, a, t, l), ve(a, 2), It(a));
                    break;
                }
            }
            t = t.return;
        } }
    function Xc(l, t, u) { var a = l.pingCache; if (a === null) {
        a = l.pingCache = new Qs;
        var e = new Set;
        a.set(t, e);
    }
    else
        e = a.get(t), e === void 0 && (e = new Set, a.set(t, e)); e.has(u) || (Mc = !0, e.add(u), l = ws.bind(null, l, t, u), t.then(l, l)); }
    function ws(l, t, u) { var a = l.pingCache; a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, rl === l && (W & u) === u && ((Nl === 4 || Nl === 3 && (W & 62914560) === W && 300 > mt() - yf) && (nl & 2) === 0 ? Fa(l, 0) : df |= u, Ka === W && (Ka = 0)), It(l); }
    function Km(l, t) { t === 0 && (t = Co()), l = Iu(l, t), l !== null && (ve(l, t), It(l)); }
    function $s(l) { var t = l.memoizedState, u = 0; t !== null && (u = t.retryLane), Km(l, u); }
    function Ws(l, t) { var u = 0; switch (l.tag) {
        case 31:
        case 13:
            var a = l.stateNode, e = l.memoizedState;
            e !== null && (u = e.retryLane);
            break;
        case 19:
            a = l.stateNode;
            break;
        case 22:
            a = l.stateNode._retryCache;
            break;
        default: throw Error(h(314));
    } a !== null && a.delete(t), Km(l, u); }
    function Fs(l, t) { return Zf(l, t); }
    var Ia = null, Pa = null, Qc = !1, bf = !1, jc = !1, Xu = 0;
    function It(l) { l !== Pa && l.next === null && (Pa === null ? Ia = Pa = l : Pa = Pa.next = l), bf = !0, Qc || (Qc = !0, Is()); }
    function Le(l, t) { if (!jc && bf) {
        jc = !0;
        do
            for (var u = !1, a = Ia; a !== null;) {
                if (l !== 0) {
                    var e = a.pendingLanes;
                    if (e === 0)
                        var n = 0;
                    else {
                        var f = a.suspendedLanes, i = a.pingedLanes;
                        n = (1 << 31 - yt(42 | l) + 1) - 1, n &= e & ~(f & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
                    }
                    n !== 0 && (u = !0, Wm(a, n));
                }
                else
                    n = W, n = mn(a, a === rl ? n : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1), (n & 3) === 0 || oe(a, n) || (u = !0, Wm(a, n));
                a = a.next;
            }
        while (u);
        jc = !1;
    } }
    function ks() { Jm(); }
    function Jm() { bf = Qc = !1; var l = 0; Xu !== 0 && o1() && (l = Xu); for (var t = mt(), u = null, a = Ia; a !== null;) {
        var e = a.next, n = wm(a, t);
        n === 0 ? (a.next = null, u === null ? Ia = e : u.next = e, e === null && (Pa = u)) : (u = a, (l !== 0 || (n & 3) !== 0) && (bf = !0)), a = e;
    } zl !== 0 && zl !== 5 || Le(l), Xu !== 0 && (Xu = 0); }
    function wm(l, t) { for (var u = l.suspendedLanes, a = l.pingedLanes, e = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n;) {
        var f = 31 - yt(n), i = 1 << f, c = e[f];
        c === -1 ? ((i & u) === 0 || (i & a) !== 0) && (e[f] = ry(i, t)) : c <= t && (l.expiredLanes |= i), n &= ~i;
    } if (t = rl, u = W, u = mn(l, l === t ? u : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), a = l.callbackNode, u === 0 || l === t && (ol === 2 || ol === 9) || l.cancelPendingCommit !== null)
        return a !== null && a !== null && Vf(a), l.callbackNode = null, l.callbackPriority = 0; if ((u & 3) === 0 || oe(l, u)) {
        if (t = u & -u, t === l.callbackPriority)
            return t;
        switch (a !== null && Vf(a), Kf(u)) {
            case 2:
            case 8:
                u = Do;
                break;
            case 32:
                u = fn;
                break;
            case 268435456:
                u = Mo;
                break;
            default: u = fn;
        }
        return a = $m.bind(null, l), u = Zf(u, a), l.callbackPriority = t, l.callbackNode = u, t;
    } return a !== null && a !== null && Vf(a), l.callbackPriority = 2, l.callbackNode = null, 2; }
    function $m(l, t) { if (zl !== 0 && zl !== 5)
        return l.callbackNode = null, l.callbackPriority = 0, null; var u = l.callbackNode; if (Ef() && l.callbackNode !== u)
        return null; var a = W; return a = mn(l, l === rl ? a : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), a === 0 ? null : (qm(l, a, t), wm(l, mt()), l.callbackNode != null && l.callbackNode === u ? $m.bind(null, l) : null); }
    function Wm(l, t) { if (Ef())
        return null; qm(l, t, !0); }
    function Is() { m1(function () { (nl & 6) !== 0 ? Zf(No, ks) : Jm(); }); }
    function Zc() { if (Xu === 0) {
        var l = ea;
        l === 0 && (l = cn, cn <<= 1, (cn & 261888) === 0 && (cn = 256)), Xu = l;
    } return Xu; }
    function Fm(l) { return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : hn(l); }
    function Ps(l, t, u, a, e) { if (t === "submit" && u && u.stateNode === e) {
        var n = Fm((e[nt] || null).action), f = a.submitter;
        f && (t = (t = f[nt] || null) ? Fm(t.formAction) : f.getAttribute("formAction"), t !== null && (n = t, f = null));
        var i = new En("action", "action", null, a, e);
        l.push({ event: i, listeners: [{ instance: null, listener: function () { if (a.defaultPrevented) {
                        if (Xu !== 0) {
                            var c = new FormData(e, f);
                            Wi(u, { pending: !0, data: c, method: e.method, action: n }, null, c);
                        }
                    }
                    else
                        typeof n == "function" && (i.preventDefault(), c = new FormData(e, f), Wi(u, { pending: !0, data: c, method: e.method, action: n }, n, c)); }, currentTarget: e }] });
    } }
    for (var Vc = 0; Vc < yi.length; Vc++) {
        var xc = yi[Vc], l1 = xc.toLowerCase(), t1 = xc[0].toUpperCase() + xc.slice(1);
        qt(l1, "on" + t1);
    }
    qt(z0, "onAnimationEnd"), qt(_0, "onAnimationIteration"), qt(O0, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(vs, "onTransitionRun"), qt(ms, "onTransitionStart"), qt(ds, "onTransitionCancel"), qt(A0, "onTransitionEnd"), ba("onMouseEnter", ["mouseout", "mouseover"]), ba("onMouseLeave", ["mouseout", "mouseover"]), ba("onPointerEnter", ["pointerout", "pointerover"]), ba("onPointerLeave", ["pointerout", "pointerover"]), Wu("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Wu("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Wu("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Wu("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Wu("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Wu("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Ke = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), u1 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ke));
    function km(l, t) { t = (t & 4) !== 0; for (var u = 0; u < l.length; u++) {
        var a = l[u], e = a.event;
        a = a.listeners;
        l: {
            var n = void 0;
            if (t)
                for (var f = a.length - 1; 0 <= f; f--) {
                    var i = a[f], c = i.instance, y = i.currentTarget;
                    if (i = i.listener, c !== n && e.isPropagationStopped())
                        break l;
                    n = i, e.currentTarget = y;
                    try {
                        n(e);
                    }
                    catch (g) {
                        _n(g);
                    }
                    e.currentTarget = null, n = c;
                }
            else
                for (f = 0; f < a.length; f++) {
                    if (i = a[f], c = i.instance, y = i.currentTarget, i = i.listener, c !== n && e.isPropagationStopped())
                        break l;
                    n = i, e.currentTarget = y;
                    try {
                        n(e);
                    }
                    catch (g) {
                        _n(g);
                    }
                    e.currentTarget = null, n = c;
                }
        }
    } }
    function $(l, t) { var u = t[Bo]; u === void 0 && (u = t[Bo] = new Set); var a = l + "__bubble"; u.has(a) || (Im(t, l, 2, !1), u.add(a)); }
    function Lc(l, t, u) { var a = 0; t && (a |= 4), Im(u, l, a, t); }
    var zf = "_reactListening" + Math.random().toString(36).slice(2);
    function Kc(l) { if (!l[zf]) {
        l[zf] = !0, Qo.forEach(function (u) { u !== "selectionchange" && (u1.has(u) || Lc(u, !1, l), Lc(u, !0, l)); });
        var t = l.nodeType === 9 ? l : l.ownerDocument;
        t === null || t[zf] || (t[zf] = !0, Lc("selectionchange", !1, t));
    } }
    function Im(l, t, u, a) { switch (Zd(t)) {
        case 2:
            var e = $1;
            break;
        case 8:
            e = W1;
            break;
        default: e = mo;
    } u = e.bind(null, t, u, l), e = void 0, !Pf || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (e = !0), a ? e !== void 0 ? l.addEventListener(t, u, { capture: !0, passive: e }) : l.addEventListener(t, u, !0) : e !== void 0 ? l.addEventListener(t, u, { passive: e }) : l.addEventListener(t, u, !1); }
    function Jc(l, t, u, a, e) { var n = a; if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
        l: for (;;) {
            if (a === null)
                return;
            var f = a.tag;
            if (f === 3 || f === 4) {
                var i = a.stateNode.containerInfo;
                if (i === e)
                    break;
                if (f === 4)
                    for (f = a.return; f !== null;) {
                        var c = f.tag;
                        if ((c === 3 || c === 4) && f.stateNode.containerInfo === e)
                            return;
                        f = f.return;
                    }
                for (; i !== null;) {
                    if (f = $u(i), f === null)
                        return;
                    if (c = f.tag, c === 5 || c === 6 || c === 26 || c === 27) {
                        a = n = f;
                        continue l;
                    }
                    i = i.parentNode;
                }
            }
            a = a.return;
        } Io(function () { var y = n, g = kf(u), E = []; l: {
        var m = N0.get(l);
        if (m !== void 0) {
            var r = En, z = l;
            switch (l) {
                case "keypress": if (Sn(u) === 0)
                    break l;
                case "keydown":
                case "keyup":
                    r = jy;
                    break;
                case "focusin":
                    z = "focus", r = ai;
                    break;
                case "focusout":
                    z = "blur", r = ai;
                    break;
                case "beforeblur":
                case "afterblur":
                    r = ai;
                    break;
                case "click": if (u.button === 2)
                    break l;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    r = t0;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    r = My;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    r = Ky;
                    break;
                case z0:
                case _0:
                case O0:
                    r = Ry;
                    break;
                case A0:
                    r = wy;
                    break;
                case "scroll":
                case "scrollend":
                    r = Ny;
                    break;
                case "wheel":
                    r = Wy;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    r = qy;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    r = a0;
                    break;
                case "submit":
                    r = xy;
                    break;
                case "toggle":
                case "beforetoggle": r = ky;
            }
            var D = (t & 4) !== 0, V = !D && (l === "scroll" || l === "scrollend"), d = D ? m !== null ? m + "Capture" : null : m;
            D = [];
            for (var o = y, s; o !== null;) {
                var T = o;
                if (s = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || s === null || d === null || (T = ye(o, d), T != null && D.push(Je(o, T, s))), V)
                    break;
                o = o.return;
            }
            0 < D.length && (m = new r(m, z, null, u, g), E.push({ event: m, listeners: D }));
        }
    } if ((t & 7) === 0) {
        l: {
            if (r = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", r && u !== Ff && (z = u.relatedTarget || u.fromElement) && ($u(z) || z[Sa]))
                break l;
            (m || r) && (z = g.window === g ? g : (r = g.ownerDocument) ? r.defaultView || r.parentWindow : window, m ? (r = u.relatedTarget || u.toElement, m = y, r = r ? $u(r) : null, r !== null && (V = L(r), D = r.tag, r !== V || D !== 5 && D !== 27 && D !== 6) && (r = null)) : (m = null, r = y), m !== r && (D = t0, T = "onMouseLeave", d = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (D = a0, T = "onPointerLeave", d = "onPointerEnter", o = "pointer"), V = m == null ? z : de(m), s = r == null ? z : de(r), z = new D(T, o + "leave", m, u, g), z.target = V, z.relatedTarget = s, T = null, $u(g) === y && (D = new D(d, o + "enter", r, u, g), D.target = s, D.relatedTarget = V, T = D), V = T, D = m && r ? ql(m, r, a1) : null, m !== null && Pm(E, z, m, D, !1), r !== null && V !== null && Pm(E, V, r, D, !0)));
        }
        l: {
            if (m = y ? de(y) : window, r = m.nodeName && m.nodeName.toLowerCase(), r === "select" || r === "input" && m.type === "file")
                var N = m0;
            else if (o0(m))
                if (d0)
                    N = is;
                else {
                    N = ns;
                    var F = es;
                }
            else
                r = m.nodeName, !r || r.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && Wf(y.elementType) && (N = m0) : N = fs;
            if (N && (N = N(l, y))) {
                v0(E, N, u, g);
                break l;
            }
            F && F(l, m, y);
        }
        switch (F = y ? de(y) : window, l) {
            case "focusin":
                (o0(F) || F.contentEditable === "true") && (Da = F, vi = y, be = null);
                break;
            case "focusout":
                be = vi = Da = null;
                break;
            case "mousedown":
                mi = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                mi = !1, E0(E, u, g);
                break;
            case "selectionchange": if (os)
                break;
            case "keydown":
            case "keyup": E0(E, u, g);
        }
        var C;
        if (ni)
            l: {
                switch (l) {
                    case "compositionstart":
                        var p = "onCompositionStart";
                        break l;
                    case "compositionend":
                        p = "onCompositionEnd";
                        break l;
                    case "compositionupdate":
                        p = "onCompositionUpdate";
                        break l;
                }
                p = void 0;
            }
        else
            Na ? i0(l, u) && (p = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (p = "onCompositionStart");
        p && (e0 && u.locale !== "ko" && (Na || p !== "onCompositionStart" ? p === "onCompositionEnd" && Na && (C = Po()) : (Tu = g, li = "value" in Tu ? Tu.value : Tu.textContent, Na = !0)), F = _f(y, p), 0 < F.length && (p = new u0(p, l, null, u, g), E.push({ event: p, listeners: F }), C ? p.data = C : (C = c0(u), C !== null && (p.data = C)))), (C = Py ? ls(l, u) : ts(l, u)) && (p = _f(y, "onBeforeInput"), 0 < p.length && (F = new u0("onBeforeInput", "beforeinput", null, u, g), E.push({ event: F, listeners: p }), F.data = C)), Ps(E, l, y, u, g);
    } km(E, t); }); }
    function Je(l, t, u) { return { instance: l, listener: t, currentTarget: u }; }
    function _f(l, t) { for (var u = t + "Capture", a = []; l !== null;) {
        var e = l, n = e.stateNode;
        if (e = e.tag, e !== 5 && e !== 26 && e !== 27 || n === null || (e = ye(l, u), e != null && a.unshift(Je(l, e, n)), e = ye(l, t), e != null && a.push(Je(l, e, n))), l.tag === 3)
            return a;
        l = l.return;
    } return []; }
    function a1(l) { if (l === null)
        return null; do
        l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27); return l || null; }
    function Pm(l, t, u, a, e) { for (var n = t._reactName, f = []; u !== null && u !== a;) {
        var i = u, c = i.alternate, y = i.stateNode;
        if (i = i.tag, c !== null && c === a)
            break;
        i !== 5 && i !== 26 && i !== 27 || y === null || (c = y, e ? (y = ye(u, n), y != null && f.unshift(Je(u, y, c))) : e || (y = ye(u, n), y != null && f.push(Je(u, y, c)))), u = u.return;
    } f.length !== 0 && l.push({ event: t, listeners: f }); }
    var e1 = /\r\n?/g, n1 = /\u0000|\uFFFD/g;
    function ld(l) {
        return (typeof l == "string" ? l : "" + l).replace(e1, `
`).replace(n1, "");
    }
    function td(l, t) { return t = ld(t), ld(l) === t; }
    function ml(l, t, u, a, e, n) { switch (u) {
        case "children":
            if (typeof a == "string")
                t === "body" || t === "textarea" && a === "" || _a(l, a);
            else if (typeof a == "number" || typeof a == "bigint")
                t !== "body" && _a(l, "" + a);
            else
                return;
            break;
        case "className":
            rn(l, "class", a);
            break;
        case "tabIndex":
            rn(l, "tabindex", a);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            rn(l, u, a);
            break;
        case "style":
            Fo(l, a, n);
            return;
        case "data": if (t !== "object") {
            rn(l, "data", a);
            break;
        }
        case "src":
        case "href":
            if (a === "" && (t !== "a" || u !== "href")) {
                l.removeAttribute(u);
                break;
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                l.removeAttribute(u);
                break;
            }
            a = hn(a), l.setAttribute(u, a);
            break;
        case "action":
        case "formAction":
            if (typeof a == "function") {
                l.setAttribute(u, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break;
            }
            else
                typeof n == "function" && (u === "formAction" ? (t !== "input" && ml(l, t, "name", e.name, e, null), ml(l, t, "formEncType", e.formEncType, e, null), ml(l, t, "formMethod", e.formMethod, e, null), ml(l, t, "formTarget", e.formTarget, e, null)) : (ml(l, t, "encType", e.encType, e, null), ml(l, t, "method", e.method, e, null), ml(l, t, "target", e.target, e, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                l.removeAttribute(u);
                break;
            }
            a = hn(a), l.setAttribute(u, a);
            break;
        case "onClick":
            a != null && (l.onclick = Vt);
            return;
        case "onScroll":
            a != null && $("scroll", l);
            return;
        case "onScrollEnd":
            a != null && $("scrollend", l);
            return;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html" in a))
                    throw Error(h(61));
                if (u = a.__html, u != null) {
                    if (e.children != null)
                        throw Error(h(60));
                    n?.__html !== u && (l.innerHTML = u);
                }
            }
            break;
        case "multiple":
            l.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "muted":
            l.muted = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref": break;
        case "autoFocus": break;
        case "xlinkHref":
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                l.removeAttribute("xlink:href");
                break;
            }
            u = hn(a), l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", u);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
            break;
        case "capture":
        case "download":
            a === !0 ? l.setAttribute(u, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(u, a) : l.removeAttribute(u);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(u, a) : l.removeAttribute(u);
            break;
        case "rowSpan":
        case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(u) : l.setAttribute(u, a);
            break;
        case "popover":
            $("beforetoggle", l), $("toggle", l), sn(l, "popover", a);
            break;
        case "xlinkActuate":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
        case "xlinkArcrole":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
        case "xlinkRole":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
        case "xlinkShow":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
        case "xlinkTitle":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
        case "xlinkType":
            uu(l, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
        case "xmlBase":
            uu(l, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
        case "xmlLang":
            uu(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
        case "xmlSpace":
            uu(l, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
        case "is":
            sn(l, "is", a);
            break;
        case "innerText":
        case "textContent": return;
        default: if (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N")
            u = Oy.get(u) || u, sn(l, u, a);
        else
            return;
    } al = !0; }
    function wc(l, t, u, a, e, n) { switch (u) {
        case "style":
            Fo(l, a, n);
            return;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html" in a))
                    throw Error(h(61));
                if (u = a.__html, u != null) {
                    if (e.children != null)
                        throw Error(h(60));
                    n?.__html !== u && (l.innerHTML = u);
                }
            }
            break;
        case "children":
            if (typeof a == "string")
                _a(l, a);
            else if (typeof a == "number" || typeof a == "bigint")
                _a(l, "" + a);
            else
                return;
            break;
        case "onScroll":
            a != null && $("scroll", l);
            return;
        case "onScrollEnd":
            a != null && $("scrollend", l);
            return;
        case "onClick":
            a != null && (l.onclick = Vt);
            return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref": return;
        case "innerText":
        case "textContent": return;
        default:
            if (!jo.hasOwnProperty(u))
                l: {
                    if (u[0] === "o" && u[1] === "n" && (e = u.endsWith("Capture"), n = u.slice(2, e ? u.length - 7 : void 0), t = l[nt] || null, t = t != null ? t[u] : null, typeof t == "function" && l.removeEventListener(n, t, e), typeof a == "function")) {
                        typeof t != "function" && t !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, a, e);
                        break l;
                    }
                    al = !0, u in l ? l[u] = a : a === !0 ? l.setAttribute(u, "") : sn(l, u, a);
                }
            return;
    } al = !0; }
    function $l(l, t, u) { switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li": break;
        case "img":
            $("error", l), $("load", l);
            var a = !1, e = !1, n;
            for (n in u)
                if (u.hasOwnProperty(n)) {
                    var f = u[n];
                    if (f != null)
                        switch (n) {
                            case "src":
                                a = !0;
                                break;
                            case "srcSet":
                                e = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML": throw Error(h(137, t));
                            default: ml(l, t, n, f, u, null);
                        }
                }
            e && ml(l, t, "srcSet", u.srcSet, u, null), a && ml(l, t, "src", u.src, u, null);
            return;
        case "input":
            $("invalid", l);
            var i = n = f = e = null, c = null, y = null;
            for (a in u)
                if (u.hasOwnProperty(a)) {
                    var g = u[a];
                    if (g != null)
                        switch (a) {
                            case "name":
                                e = g;
                                break;
                            case "type":
                                f = g;
                                break;
                            case "checked":
                                c = g;
                                break;
                            case "defaultChecked":
                                y = g;
                                break;
                            case "value":
                                n = g;
                                break;
                            case "defaultValue":
                                i = g;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (g != null)
                                    throw Error(h(137, t));
                                break;
                            default: ml(l, t, a, g, u, null);
                        }
                }
            Jo(l, n, i, c, y, f, e, !1);
            return;
        case "select":
            $("invalid", l), a = f = n = null;
            for (e in u)
                if (u.hasOwnProperty(e) && (i = u[e], i != null))
                    switch (e) {
                        case "value":
                            n = i;
                            break;
                        case "defaultValue":
                            f = i;
                            break;
                        case "multiple": a = i;
                        default: ml(l, t, e, i, u, null);
                    }
            t = n, u = f, l.multiple = !!a, t != null ? za(l, !!a, t, !1) : u != null && za(l, !!a, u, !0);
            return;
        case "textarea":
            $("invalid", l), n = e = a = null;
            for (f in u)
                if (u.hasOwnProperty(f) && (i = u[f], i != null))
                    switch (f) {
                        case "value":
                            a = i;
                            break;
                        case "defaultValue":
                            e = i;
                            break;
                        case "children":
                            n = i;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (i != null)
                                throw Error(h(91));
                            break;
                        default: ml(l, t, f, i, u, null);
                    }
            $o(l, a, e, n);
            return;
        case "option":
            for (c in u)
                u.hasOwnProperty(c) && (a = u[c], a != null) && (c === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : ml(l, t, c, a, u, null));
            return;
        case "dialog":
            $("beforetoggle", l), $("toggle", l), $("cancel", l), $("close", l);
            break;
        case "iframe":
        case "object":
            $("load", l);
            break;
        case "video":
        case "audio":
            for (a = 0; a < Ke.length; a++)
                $(Ke[a], l);
            break;
        case "image":
            $("error", l), $("load", l);
            break;
        case "details":
            $("toggle", l);
            break;
        case "embed":
        case "source":
        case "link": $("error", l), $("load", l);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (y in u)
                if (u.hasOwnProperty(y) && (a = u[y], a != null))
                    switch (y) {
                        case "children":
                        case "dangerouslySetInnerHTML": throw Error(h(137, t));
                        default: ml(l, t, y, a, u, null);
                    }
            return;
        default: if (Wf(t)) {
            for (g in u)
                u.hasOwnProperty(g) && (a = u[g], a !== void 0 && wc(l, t, g, a, u, void 0));
            return;
        }
    } for (i in u)
        u.hasOwnProperty(i) && (a = u[i], a != null && ml(l, t, i, a, u, null)); }
    var f1 = {};
    function i1(l, t, u, a) { switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li": break;
        case "input":
            var e = null, n = null, f = null, i = null, c = null, y = null, g = null;
            for (r in u) {
                var E = u[r];
                if (u.hasOwnProperty(r) && E != null)
                    switch (r) {
                        case "checked": break;
                        case "value": break;
                        case "defaultValue": c = E;
                        default: a.hasOwnProperty(r) || ml(l, t, r, null, a, E);
                    }
            }
            for (var m in a) {
                var r = a[m];
                if (E = u[m], a.hasOwnProperty(m) && (r != null || E != null))
                    switch (m) {
                        case "type":
                            r !== E && (al = !0), n = r;
                            break;
                        case "name":
                            r !== E && (al = !0), e = r;
                            break;
                        case "checked":
                            r !== E && (al = !0), y = r;
                            break;
                        case "defaultChecked":
                            r !== E && (al = !0), g = r;
                            break;
                        case "value":
                            r !== E && (al = !0), f = r;
                            break;
                        case "defaultValue":
                            r !== E && (al = !0), i = r;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (r != null)
                                throw Error(h(137, t));
                            break;
                        default: r !== E && ml(l, t, m, r, a, E);
                    }
            }
            wf(l, f, i, c, y, g, n, e);
            return;
        case "select":
            r = f = i = m = null;
            for (n in u)
                if (c = u[n], u.hasOwnProperty(n) && c != null)
                    switch (n) {
                        case "value": break;
                        case "multiple": r = c;
                        default: a.hasOwnProperty(n) || ml(l, t, n, null, a, c);
                    }
            for (e in a)
                if (n = a[e], c = u[e], a.hasOwnProperty(e) && (n != null || c != null))
                    switch (e) {
                        case "value":
                            n !== c && (al = !0), m = n;
                            break;
                        case "defaultValue":
                            n !== c && (al = !0), i = n;
                            break;
                        case "multiple": n !== c && (al = !0), f = n;
                        default: n !== c && ml(l, t, e, n, a, c);
                    }
            t = i, u = f, a = r, m != null ? za(l, !!u, m, !1) : !!a != !!u && (t != null ? za(l, !!u, t, !0) : za(l, !!u, u ? [] : "", !1));
            return;
        case "textarea":
            r = m = null;
            for (i in u)
                if (e = u[i], u.hasOwnProperty(i) && e != null && !a.hasOwnProperty(i))
                    switch (i) {
                        case "value": break;
                        case "children": break;
                        default: ml(l, t, i, null, a, e);
                    }
            for (f in a)
                if (e = a[f], n = u[f], a.hasOwnProperty(f) && (e != null || n != null))
                    switch (f) {
                        case "value":
                            e !== n && (al = !0), m = e;
                            break;
                        case "defaultValue":
                            e !== n && (al = !0), r = e;
                            break;
                        case "children": break;
                        case "dangerouslySetInnerHTML":
                            if (e != null)
                                throw Error(h(91));
                            break;
                        default: e !== n && ml(l, t, f, e, a, n);
                    }
            wo(l, m, r);
            return;
        case "option":
            for (var z in u)
                m = u[z], u.hasOwnProperty(z) && m != null && !a.hasOwnProperty(z) && (z === "selected" ? l.selected = !1 : ml(l, t, z, null, a, m));
            for (c in a)
                m = a[c], r = u[c], a.hasOwnProperty(c) && m !== r && (m != null || r != null) && (c === "selected" ? (m !== r && (al = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : ml(l, t, c, m, a, r));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var D in u)
                m = u[D], u.hasOwnProperty(D) && m != null && !a.hasOwnProperty(D) && ml(l, t, D, null, a, m);
            for (y in a)
                if (m = a[y], r = u[y], a.hasOwnProperty(y) && m !== r && (m != null || r != null))
                    switch (y) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (m != null)
                                throw Error(h(137, t));
                            break;
                        default: ml(l, t, y, m, a, r);
                    }
            return;
        default: if (Wf(t)) {
            for (var V in u)
                m = u[V], u.hasOwnProperty(V) && m !== void 0 && !a.hasOwnProperty(V) && wc(l, t, V, void 0, a, m);
            for (g in a)
                m = a[g], r = u[g], !a.hasOwnProperty(g) || m === r || m === void 0 && r === void 0 || wc(l, t, g, m, a, r);
            return;
        }
    } for (var d in u)
        m = u[d], u.hasOwnProperty(d) && m != null && !a.hasOwnProperty(d) && ml(l, t, d, null, a, m); for (E in a)
        m = a[E], r = u[E], !a.hasOwnProperty(E) || m === r || m == null && r == null || ml(l, t, E, m, a, r); }
    function ud(l) { switch (l) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link": return !0;
        default: return !1;
    } }
    function c1() { if (typeof performance.getEntriesByType == "function") {
        for (var l = 0, t = 0, u = performance.getEntriesByType("resource"), a = 0; a < u.length; a++) {
            var e = u[a], n = e.transferSize, f = e.initiatorType, i = e.duration;
            if (n && i && ud(f)) {
                for (f = 0, i = e.responseEnd, a += 1; a < u.length; a++) {
                    var c = u[a], y = c.startTime;
                    if (y > i)
                        break;
                    var g = c.transferSize, E = c.initiatorType;
                    g && ud(E) && (c = c.responseEnd, f += g * (c < i ? 1 : (i - y) / (c - y)));
                }
                if (--a, t += 8 * (n + f) / (e.duration / 1e3), l++, 10 < l)
                    break;
            }
        }
        if (0 < l)
            return t / l / 1e6;
    } return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5; }
    var $c = null, Wc = null;
    function we(l) { return l.nodeType === 9 ? l : l.ownerDocument; }
    function ad(l) { switch (l) {
        case "http://www.w3.org/2000/svg": return 1;
        case "http://www.w3.org/1998/Math/MathML": return 2;
        default: return 0;
    } }
    function ed(l, t) { if (l === 0)
        switch (t) {
            case "svg": return 1;
            case "math": return 2;
            default: return 0;
        } return l === 1 && t === "foreignObject" ? 0 : l; }
    function nd(l, t, u, a) { return u = we(u).createElement(l), u[xl] = a, u[nt] = t, $l(u, l, t), Gl(u), u; }
    function Fc(l, t) { return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null; }
    var kc = null;
    function o1() { var l = window.event; return l && l.type === "popstate" ? l === kc ? !1 : (kc = l, !0) : (kc = null, !1); }
    var Ic = typeof setTimeout == "function" ? setTimeout : void 0, v1 = typeof clearTimeout == "function" ? clearTimeout : void 0, fd = typeof Promise == "function" ? Promise : void 0, id = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ic, m1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof fd < "u" ? function (l) { return fd.resolve(null).then(l).catch(d1); } : Ic;
    function d1(l) { setTimeout(function () { throw l; }); }
    function Qu(l) { return l === "head"; }
    function cd(l, t) { var u = t, a = 0; do {
        var e = u.nextSibling;
        if (l.removeChild(u), e && e.nodeType === 8)
            if (u = e.data, u === "/$" || u === "/&") {
                if (a === 0) {
                    l.removeChild(e), fe(t);
                    return;
                }
                a--;
            }
            else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
                a++;
            else if (u === "html")
                fo(l.ownerDocument.documentElement);
            else if (u === "head") {
                u = l.ownerDocument.head, fo(u);
                for (var n = u.firstChild; n;) {
                    var f = n.nextSibling, i = n.nodeName;
                    n[me] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || u.removeChild(n), n = f;
                }
            }
            else
                u === "body" && fo(l.ownerDocument.body);
        u = e;
    } while (u); fe(t); }
    function od(l, t) { var u = l; l = 0; do {
        var a = u.nextSibling;
        if (u.nodeType === 1 ? t ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (t ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), a && a.nodeType === 8)
            if (u = a.data, u === "/$") {
                if (l === 0)
                    break;
                l--;
            }
            else
                u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
        u = a;
    } while (u); }
    function vd(l, t, u) { if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, u != null && (l.style.viewTransitionClass = u), u = getComputedStyle(l), u.display === "inline") {
        if (t = l.getClientRects(), t.length === 1)
            var a = 1;
        else
            for (var e = a = 0; e < t.length; e++) {
                var n = t[e];
                0 < n.width && 0 < n.height && a++;
            }
        a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + u.paddingTop, l.marginBottom = "-" + u.paddingBottom);
    } }
    function md(l, t) { l = l.style, t = t.style; var u = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null; l.viewTransitionName = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), u = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = u == null || typeof u == "boolean" ? "" : ("" + u).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (u = t.display, l.display = u == null || typeof u == "boolean" ? "" : u, u = t.margin, u != null ? l.margin = u : (u = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = u == null || typeof u == "boolean" ? "" : u, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t))); }
    function y1(l, t, u) { return u = u.ownerDocument.defaultView, { rect: l, abs: t.position === "absolute" || t.position === "fixed", clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px", view: 0 <= l.bottom && 0 <= l.right && l.top <= u.innerHeight && l.left <= u.innerWidth }; }
    function Pc(l) { var t = l.getBoundingClientRect(), u = getComputedStyle(l); return y1(t, u, l); }
    function s1(l) { return l.documentElement.clientHeight; }
    function r1(l) { this.addEventListener("load", l), this.addEventListener("error", l); }
    function h1(l, t, u, a, e, n, f, i, c) { var y = t.nodeType === 9 ? t : t.ownerDocument; try {
        var g = y.startViewTransition({ update: function () { var m = y.defaultView, r = m.navigation && m.navigation.transition, z = y.fonts.status; a(); var D = []; if (z === "loaded" && (s1(y), y.fonts.status === "loading" && D.push(y.fonts.ready)), z = D.length, l !== null)
                for (var V = l.suspenseyImages, d = 0, o = 0; o < V.length; o++) {
                    var s = V[o];
                    if (!s.complete) {
                        var T = s.getBoundingClientRect();
                        if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                            if (d += Hd(s), d > Nf) {
                                D.length = z;
                                break;
                            }
                            s = new Promise(r1.bind(s)), D.push(s);
                        }
                    }
                } if (0 < D.length)
                return m = Promise.race([Promise.all(D), new Promise(function (N) { return setTimeout(N, 500); })]).then(e, e), (r ? Promise.allSettled([r.finished, m]) : m).then(n, n); if (e(), r)
                return r.finished.then(n, n); n(); }, types: u });
        y.__reactViewTransition = g;
        var E = [];
        return g.ready.then(function () { for (var m = y.documentElement.getAnimations({ subtree: !0 }), r = 0; r < m.length; r++) {
            var z = m[r], D = z.effect, V = D.pseudoElement;
            if (V != null && V.startsWith("::view-transition")) {
                E.push(z), z = D.getKeyframes();
                for (var d = V = void 0, o = !0, s = 0; s < z.length; s++) {
                    var T = z[s], N = T.width;
                    if (V === void 0)
                        V = N;
                    else if (V !== N) {
                        o = !1;
                        break;
                    }
                    if (N = T.height, d === void 0)
                        d = N;
                    else if (d !== N) {
                        o = !1;
                        break;
                    }
                    delete T.width, delete T.height, T.transform === "none" && delete T.transform;
                }
                o && V !== void 0 && d !== void 0 && (D.setKeyframes(z), o = getComputedStyle(D.target, D.pseudoElement), o.width !== V || o.height !== d) && (o = z[0], o.width = V, o.height = d, o = z[z.length - 1], o.width = V, o.height = d, D.setKeyframes(z));
            }
        } f(); }, function (m) { y.__reactViewTransition === g && (y.__reactViewTransition = null); try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && c(m);
        }
        finally {
            a(), e(), f();
        } }), g.finished.finally(function () { for (var m = 0; m < E.length; m++)
            E[m].cancel(); y.__reactViewTransition === g && (y.__reactViewTransition = null), i(); }), g;
    }
    catch {
        return a(), e(), f(), null;
    } }
    function ra(l, t) { this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")"; }
    ra.prototype.animate = function (l, t) { return t = typeof t == "number" ? { duration: t } : x({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t); }, ra.prototype.getAnimations = function () { for (var l = this._scope, t = this._selector, u = l.getAnimations({ subtree: !0 }), a = [], e = 0; e < u.length; e++) {
        var n = u[e].effect;
        n !== null && n.target === l && n.pseudoElement === t && a.push(u[e]);
    } return a; }, ra.prototype.getComputedStyle = function () { return getComputedStyle(this._scope, this._selector); };
    function dd(l) { return { name: l, group: new ra("group", l), imagePair: new ra("image-pair", l), old: new ra("old", l), new: new ra("new", l) }; }
    function bt(l) { this._fragmentFiber = l, this._observers = this._eventListeners = null; }
    bt.prototype.addEventListener = function (l, t, u) { var a = null, e = null; if (!(u != null && typeof u != "boolean" && (a = u.signal || null, a !== null && a.aborted))) {
        this._eventListeners === null && (this._eventListeners = []);
        var n = this._eventListeners;
        if (sd(n, l, t, u) === -1) {
            var f = this, i = t;
            u != null && typeof u != "boolean" && u.once === !0 && (i = function (c) { f.removeEventListener(l, t, u), typeof t == "function" ? t.call(this, c) : t.handleEvent(c); }), a !== null && (e = f.removeEventListener.bind(f, l, t, u), a.addEventListener("abort", e, { once: !0 }), e = a.removeEventListener.bind(a, "abort", e)), a = le(u), n.push({ type: l, listener: t, optionsOrUseCapture: u, attachedListener: i, cleanup: e }), S(this._fragmentFiber.child, !1, g1, l, i, a);
        }
        this._eventListeners = n;
    } };
    function g1(l, t, u, a) { return cl(l).addEventListener(t, u, a), !1; }
    bt.prototype.removeEventListener = function (l, t, u) { var a = this._eventListeners; if (a !== null && (t = sd(a, l, t, u), t !== -1)) {
        var e = a[t];
        u = e.attachedListener;
        var n = e.cleanup;
        e = le(e.optionsOrUseCapture), S(this._fragmentFiber.child, !1, S1, l, u, e), a.splice(t, 1), n !== null && n();
    } };
    function S1(l, t, u, a) { return cl(l).removeEventListener(t, u, a), !1; }
    function le(l) { return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l; }
    function yd(l) { return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0"); }
    function sd(l, t, u, a) { if (l.length === 0)
        return -1; a = yd(a); for (var e = 0; e < l.length; e++) {
        var n = l[e];
        if (n.type === t && n.listener === u && yd(n.optionsOrUseCapture) === a)
            return e;
    } return -1; }
    bt.prototype.dispatchEvent = function (l) { var t = Y(this._fragmentFiber); if (t === null)
        return !0; t = cl(t); var u = this._eventListeners; if (u !== null && 0 < u.length || !l.bubbles) {
        var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
        if (u)
            for (var e = 0; e < u.length; e++) {
                var n = u[e];
                a.addEventListener(n.type, n.attachedListener, le(n.optionsOrUseCapture));
            }
        if (t.appendChild(a), l = a.dispatchEvent(l), u)
            for (e = 0; e < u.length; e++)
                n = u[e], a.removeEventListener(n.type, n.attachedListener, le(n.optionsOrUseCapture));
        return t.removeChild(a), l;
    } return t.dispatchEvent(l); }, bt.prototype.focus = function (l) { S(this._fragmentFiber.child, !0, rd, l, void 0, void 0); };
    function rd(l, t) { return l.tag === 6 ? !1 : (l = cl(l), C1(l, t)); }
    bt.prototype.focusLast = function (l) { var t = []; S(this._fragmentFiber.child, !0, lo, t, void 0, void 0); for (var u = t.length - 1; 0 <= u && !rd(t[u], l); u--)
        ; };
    function lo(l, t) { return t.push(l), !1; }
    bt.prototype.blur = function () { var l = Y(this._fragmentFiber); l !== null && (l = cl(l), l = we(l).activeElement, l !== null && S(this._fragmentFiber.child, !1, T1, l, void 0, void 0)); };
    function T1(l, t) { return l.tag === 6 ? !1 : (l = cl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1); }
    bt.prototype.observeUsing = function (l) { this._observers === null && (this._observers = new Set), this._observers.add(l), S(this._fragmentFiber.child, !1, E1, l, void 0, void 0); };
    function E1(l, t) { return l.tag === 6 || (l = cl(l), t.observe(l)), !1; }
    bt.prototype.unobserveUsing = function (l) { var t = this._observers; if (t !== null && t.has(l)) {
        t.delete(l), S(this._fragmentFiber.child, !1, b1, l, void 0, void 0);
        for (var u = t = 0; u < Xt.length; u++) {
            var a = Xt[u];
            a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Xt[t++] = a;
        }
        Xt.length = t;
    } };
    function b1(l, t) { return l.tag === 6 || (l = cl(l), t.unobserve(l)), !1; }
    var Xt = [], to = !1;
    function z1(l, t, u) { Xt.push({ fragmentInstance: l, observer: t, instance: u }), to || (to = !0, R1(function () { to = !1; var a = Xt; Xt = []; for (var e = 0; e < a.length; e++) {
        var n = a[e];
        n.observer.unobserve(n.instance);
    } })); }
    bt.prototype.getClientRects = function () { var l = []; return S(this._fragmentFiber.child, !1, _1, l, void 0, void 0), l; };
    function _1(l, t) { if (l.tag === 6) {
        l = l.stateNode;
        var u = l.ownerDocument.createRange();
        u.selectNodeContents(l), t.push.apply(t, u.getClientRects());
    }
    else
        l = cl(l), t.push.apply(t, l.getClientRects()); return !1; }
    bt.prototype.getRootNode = function (l) { var t = Y(this._fragmentFiber); return t === null ? this : cl(t).getRootNode(l); }, bt.prototype.compareDocumentPosition = function (l) { var t = Y(this._fragmentFiber); if (t === null)
        return Node.DOCUMENT_POSITION_DISCONNECTED; var u = []; S(this._fragmentFiber.child, !1, lo, u, void 0, void 0); var a = cl(t); if (u.length === 0) {
        if (u = a, _l(this._fragmentFiber)) {
            l: {
                for (t = this._fragmentFiber.return; t !== null;) {
                    if (t.tag === 4) {
                        t = t.stateNode.containerInfo;
                        break l;
                    }
                    if (t.tag === 3 || t.tag === 5 || t.tag === 27)
                        break;
                    t = t.return;
                }
                t = null;
            }
            t != null && (u = t);
        }
        t = this._fragmentFiber;
        var e = a = u.compareDocumentPosition(l);
        return u === l ? e = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (u = Il(t)[1], u === null ? e = Node.DOCUMENT_POSITION_PRECEDING : (l = cl(u).compareDocumentPosition(l), e = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), e |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    } t = cl(u[0]), e = cl(u[u.length - 1]); var n = _l(this._fragmentFiber) ? t.parentElement : a; if (n == null)
        return Node.DOCUMENT_POSITION_DISCONNECTED; a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY; var f = t.compareDocumentPosition(l), i = e.compareDocumentPosition(l), c = f & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY; return i = a && n && f & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && e === l || c || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && e === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || O1(t, this._fragmentFiber, u[0], u[u.length - 1], l) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC; };
    function O1(l, t, u, a, e) { var n = $u(e); if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (u = !!n)
            l: {
                for (; n !== null;) {
                    if (n.tag === 7 && (n === t || n.alternate === t)) {
                        u = !0;
                        break l;
                    }
                    n = n.return;
                }
                u = !1;
            }
        return u;
    } if (l & Node.DOCUMENT_POSITION_CONTAINS) {
        if (n === null)
            return n = e.ownerDocument, e === n || e === n.documentElement || e === n.body;
        l: {
            for (n = t, t = Y(t); n !== null;) {
                if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
                    n = !0;
                    break l;
                }
                n = n.return;
            }
            n = !1;
        }
        return n;
    } return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === u) && (t = ql(u, n, zt), t === null ? t = !1 : (S(t, !0, Pl, n, u), n = Zl, Zl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = ql(a, n, zt), t === null ? t = !1 : (S(t, !0, pl, n, a), n = Zl, Fl = Zl = null, t = n !== null)), t) : !1; }
    function hd(l, t) { var u = l.ownerDocument.createRange(); u.selectNodeContents(l), l = u.getBoundingClientRect(), window.scrollTo(window.scrollX + l.left, t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight); }
    bt.prototype.scrollIntoView = function (l) { if (typeof l == "object")
        throw Error(h(566)); var t = []; S(this._fragmentFiber.child, !1, lo, t, void 0, void 0); var u = l !== !1; if (t.length === 0) {
        var a = Il(this._fragmentFiber);
        if (a = u ? a[1] || a[0] || Y(this._fragmentFiber) : a[0] || a[1], a === null)
            return;
        if (a.tag === 6) {
            l = cl(a), hd(l, u);
            return;
        }
        if (a = cl(a), a.nodeType !== 9) {
            if (a.nodeType === 11) {
                u = "host" in a ? a.host : null, u !== null && u.scrollIntoView(l);
                return;
            }
            a.scrollIntoView(l);
        }
    } for (a = u ? t.length - 1 : 0; a !== (u ? -1 : t.length);) {
        var e = t[a];
        e.tag === 6 ? (e = cl(e), hd(e, u)) : cl(e).scrollIntoView(l), a += u ? -1 : 1;
    } };
    function A1(l, t) { return l = cl(l), gd(l, t), !1; }
    function gd(l, t) { l.reactFragments == null && (l.reactFragments = new Set), l.reactFragments.add(t); }
    function Sd(l, t) { var u = t._eventListeners; if (u !== null)
        for (var a = 0; a < u.length; a++) {
            var e = u[a];
            l.addEventListener(e.type, e.attachedListener, le(e.optionsOrUseCapture));
        } l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function (n) { for (var f = 0, i = 0; i < Xt.length; i++) {
        var c = Xt[i];
        (c.fragmentInstance !== t || c.observer !== n || c.instance !== l) && (Xt[f++] = c);
    } Xt.length = f, n.observe(l); }), gd(l, t)); }
    function N1(l, t) { var u = t._eventListeners; if (u !== null)
        for (var a = 0; a < u.length; a++) {
            var e = u[a];
            l.removeEventListener(e.type, e.attachedListener, le(e.optionsOrUseCapture));
        } l.nodeType !== 3 && (u = t._observers, u !== null && u.forEach(function (n) { typeof n.rootMargin == "string" ? z1(t, n, l) : n.unobserve(l); }), l.reactFragments != null && l.reactFragments.delete(t)); }
    function uo(l) { var t = l.firstChild; for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var u = t;
        switch (t = t.nextSibling, u.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                uo(u), yn(u);
                continue;
            case "SCRIPT":
            case "STYLE": continue;
            case "LINK": if (u.rel.toLowerCase() === "stylesheet")
                continue;
        }
        l.removeChild(u);
    } }
    function D1(l, t, u, a) { for (; l.nodeType === 1;) {
        var e = u;
        if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
            if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
                break;
        }
        else if (a) {
            if (!l[me])
                switch (t) {
                    case "meta":
                        if (!l.hasAttribute("itemprop"))
                            break;
                        return l;
                    case "link":
                        if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                            break;
                        if (n !== e.rel || l.getAttribute("href") !== (e.href == null || e.href === "" ? null : e.href) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin) || l.getAttribute("title") !== (e.title == null ? null : e.title))
                            break;
                        return l;
                    case "style":
                        if (l.hasAttribute("data-precedence"))
                            break;
                        return l;
                    case "script":
                        if (n = l.getAttribute("src"), (n !== (e.src == null ? null : e.src) || l.getAttribute("type") !== (e.type == null ? null : e.type) || l.getAttribute("crossorigin") !== (e.crossOrigin == null ? null : e.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                            break;
                        return l;
                    default: return l;
                }
        }
        else if (t === "input" && l.type === "hidden") {
            var n = e.name == null ? null : "" + e.name;
            if (e.type === "hidden" && l.getAttribute("name") === n)
                return l;
        }
        else
            return l;
        if (l = Ct(l.nextSibling), l === null)
            break;
    } return null; }
    function M1(l, t, u) { if (t === "")
        return null; for (; l.nodeType !== 3;)
        if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Ct(l.nextSibling), l === null))
            return null; return l; }
    function Td(l, t) { for (; l.nodeType !== 8;)
        if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ct(l.nextSibling), l === null))
            return null; return l; }
    function ao(l) { return l.data === "$?" || l.data === "$~"; }
    function eo(l) { return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading"; }
    function U1(l, t) { var u = l.ownerDocument; if (l.data === "$~")
        l._reactRetry = t;
    else if (l.data !== "$?" || u.readyState !== "loading")
        t();
    else {
        var a = function () { t(), u.removeEventListener("DOMContentLoaded", a); };
        u.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    } }
    function Ct(l) { for (; l != null; l = l.nextSibling) {
        var t = l.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                break;
            if (t === "/$" || t === "/&")
                return null;
        }
    } return l; }
    var no = null;
    function Ed(l) { l = l.nextSibling; for (var t = 0; l;) {
        if (l.nodeType === 8) {
            var u = l.data;
            if (u === "/$" || u === "/&") {
                if (t === 0)
                    return Ct(l.nextSibling);
                t--;
            }
            else
                u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || t++;
        }
        l = l.nextSibling;
    } return null; }
    function bd(l) { l = l.previousSibling; for (var t = 0; l;) {
        if (l.nodeType === 8) {
            var u = l.data;
            if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
                if (t === 0)
                    return l;
                t--;
            }
            else
                u !== "/$" && u !== "/&" || t++;
        }
        l = l.previousSibling;
    } return null; }
    function C1(l, t) { function u() { a = !0; } if (l.ownerDocument.activeElement === l)
        return !0; var a = !1; try {
        l.ownerDocument.addEventListener("focus", u, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    }
    finally {
        l.ownerDocument.removeEventListener("focus", u, !0);
    } return a; }
    function R1(l) { id(function () { id(function (t) { return l(t); }); }); }
    function zd(l, t, u) { switch (t = we(u), l) {
        case "html":
            if (l = t.documentElement, !l)
                throw Error(h(452));
            return l;
        case "head":
            if (l = t.head, !l)
                throw Error(h(453));
            return l;
        case "body":
            if (l = t.body, !l)
                throw Error(h(454));
            return l;
        default: throw Error(h(451));
    } }
    function _d(l, t, u) { for (var a in u) {
        var e = u[a];
        u.hasOwnProperty(a) && e != null && ml(l, t, a, null, f1, e);
    } u.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), yn(l); }
    function fo(l) { for (var t = l.attributes; t.length;)
        l.removeAttributeNode(t[0]); yn(l); }
    var Rt = new Map, Od = new Set;
    function $e(l) { if (typeof l.getRootNode == "function") {
        var t = l.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11)
            return t;
    } return l.nodeType === 9 ? l : l.ownerDocument; }
    var ru = X.d;
    X.d = { f: H1, r: q1, D: Y1, C: p1, L: B1, m: G1, X: Q1, S: X1, M: j1 };
    function H1() { var l = ru.f(), t = gf(); return l || t; }
    function q1(l) { var t = Ta(l); t !== null && t.tag === 5 && t.type === "form" ? Nv(t) : ru.r(l); }
    var te = typeof document > "u" ? null : document;
    function Ad(l, t, u) { var a = te; if (a && typeof t == "string" && t) {
        var e = _t(t);
        e = 'link[rel="' + l + '"][href="' + e + '"]', typeof u == "string" && (e += '[crossorigin="' + u + '"]'), Od.has(e) || (Od.add(e), l = { rel: l, crossOrigin: u, href: t }, a.querySelector(e) === null && (t = a.createElement("link"), $l(t, "link", l), Gl(t), a.head.appendChild(t)));
    } }
    function Y1(l) { ru.D(l), Ad("dns-prefetch", l, null); }
    function p1(l, t) { ru.C(l, t), Ad("preconnect", l, t); }
    function B1(l, t, u) { ru.L(l, t, u); var a = te; if (a && l && t) {
        var e = 'link[rel="preload"][as="' + _t(t) + '"]';
        t === "image" && u && u.imageSrcSet ? (e += '[imagesrcset="' + _t(u.imageSrcSet) + '"]', typeof u.imageSizes == "string" && (e += '[imagesizes="' + _t(u.imageSizes) + '"]')) : e += '[href="' + _t(l) + '"]';
        var n = e;
        switch (t) {
            case "style":
                n = ue(l);
                break;
            case "script": n = ae(l);
        }
        if (!(Rt.has(n) || (l = x({ rel: "preload", href: t === "image" && u && u.imageSrcSet ? void 0 : l, as: t }, u), Rt.set(n, l), a.querySelector(e) !== null || t === "style" && a.querySelector(We(n)) || t === "script" && a.querySelector(Fe(n))))) {
            var f = a.createElement("link");
            $l(f, "link", l), t === "style" && (f[dn] = !0, f.onload = f.onerror = function () { Xo(f); }), Gl(f), a.head.appendChild(f);
        }
    } }
    function G1(l, t) { ru.m(l, t); var u = te; if (u && l) {
        var a = t && typeof t.as == "string" ? t.as : "script", e = 'link[rel="modulepreload"][as="' + _t(a) + '"][href="' + _t(l) + '"]', n = e;
        switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script": n = ae(l);
        }
        if (!Rt.has(n) && (l = x({ rel: "modulepreload", href: l }, t), Rt.set(n, l), u.querySelector(e) === null)) {
            switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script": if (u.querySelector(Fe(n)))
                    return;
            }
            a = u.createElement("link"), $l(a, "link", l), Gl(a), u.head.appendChild(a);
        }
    } }
    function X1(l, t, u) { ru.S(l, t, u); var a = te; if (a && l) {
        var e = Ea(a).hoistableStyles, n = ue(l);
        t = t || "default";
        var f = e.get(n);
        if (!f) {
            var i = { loading: 0, preload: null };
            if (f = a.querySelector(We(n)))
                i.loading = 5;
            else {
                l = x({ rel: "stylesheet", href: l, "data-precedence": t }, u), (u = Rt.get(n)) && io(l, u);
                var c = f = a.createElement("link");
                Gl(c), $l(c, "link", l), c._p = new Promise(function (y, g) { c.onload = y, c.onerror = g; }), c.addEventListener("load", function () { i.loading |= 1; }), c.addEventListener("error", function () { i.loading |= 2; }), i.loading |= 4, Of(f, t, a);
            }
            f = { type: "stylesheet", instance: f, count: 1, state: i }, e.set(n, f);
        }
    } }
    function Q1(l, t) { ru.X(l, t); var u = te; if (u && l) {
        var a = Ea(u).hoistableScripts, e = ae(l), n = a.get(e);
        n || (n = u.querySelector(Fe(e)), n || (l = x({ src: l, async: !0 }, t), (t = Rt.get(e)) && co(l, t), n = u.createElement("script"), Gl(n), $l(n, "link", l), u.head.appendChild(n)), n = { type: "script", instance: n, count: 1, state: null }, a.set(e, n));
    } }
    function j1(l, t) { ru.M(l, t); var u = te; if (u && l) {
        var a = Ea(u).hoistableScripts, e = ae(l), n = a.get(e);
        n || (n = u.querySelector(Fe(e)), n || (l = x({ src: l, async: !0, type: "module" }, t), (t = Rt.get(e)) && co(l, t), n = u.createElement("script"), Gl(n), $l(n, "link", l), u.head.appendChild(n)), n = { type: "script", instance: n, count: 1, state: null }, a.set(e, n));
    } }
    function Nd(l, t, u, a) { var e = (e = hu.current) ? $e(e) : null; if (!e)
        throw Error(h(446)); switch (l) {
        case "meta":
        case "title": return null;
        case "style": return typeof u.precedence == "string" && typeof u.href == "string" ? (u = ue(u.href), t = Ea(e).hoistableStyles, a = t.get(u), a || (a = { type: "style", instance: null, count: 0, state: null }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
        case "link":
            if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
                l = ue(u.href);
                var n = Ea(e).hoistableStyles, f = n.get(l);
                if (f || (e = e.ownerDocument || e, f = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, n.set(l, f), (n = e.querySelector(We(l))) ? n._p || (f.instance = n, f.state.loading = 5) : (n = Rt.get(l), n || (n = { rel: "preload", as: "style", href: u.href, crossOrigin: u.crossOrigin, integrity: u.integrity, media: u.media, hrefLang: u.hrefLang, referrerPolicy: u.referrerPolicy }, Rt.set(l, n)), Z1(e, l, n, f.state))), t && a === null)
                    throw Error(h(528, ""));
                return f;
            }
            if (t && a !== null)
                throw Error(h(529, ""));
            return null;
        case "script": return t = u.async, u = u.src, typeof u == "string" && t && typeof t != "function" && typeof t != "symbol" ? (u = ae(u), t = Ea(e).hoistableScripts, a = t.get(u), a || (a = { type: "script", instance: null, count: 0, state: null }, t.set(u, a)), a) : { type: "void", instance: null, count: 0, state: null };
        default: throw Error(h(444, l));
    } }
    function ue(l) { return 'href="' + _t(l) + '"'; }
    function We(l) { return 'link[rel="stylesheet"][' + l + "]"; }
    function Dd(l) { return x({}, l, { "data-precedence": l.precedence, precedence: null }); }
    function Z1(l, t, u, a) { if (t = l.querySelector('link[rel="preload"][as="style"][' + t + "]")) {
        if (t[dn] !== !0) {
            a.loading = 1;
            return;
        }
    }
    else
        t = l.createElement("link"), t[dn] = !0, t.onload = t.onerror = Xo.bind(null, t), $l(t, "link", u), Gl(t), l.head.appendChild(t); a.preload = t, t.addEventListener("load", function () { return a.loading |= 1; }), t.addEventListener("error", function () { return a.loading |= 2; }); }
    function ae(l) { return '[src="' + _t(l) + '"]'; }
    function Fe(l) { return "script[async]" + l; }
    function Md(l, t, u) { if (t.count++, t.instance === null)
        switch (t.type) {
            case "style":
                var a = l.querySelector('style[data-href~="' + _t(u.href) + '"]');
                if (a)
                    return t.instance = a, Gl(a), a;
                var e = x({}, u, { "data-href": u.href, "data-precedence": u.precedence, href: null, precedence: null });
                return a = (l.ownerDocument || l).createElement("style"), Gl(a), $l(a, "style", e), Of(a, u.precedence, l), t.instance = a;
            case "stylesheet":
                e = ue(u.href);
                var n = l.querySelector(We(e));
                if (n)
                    return t.state.loading |= 4, t.instance = n, Gl(n), n;
                a = Dd(u), (e = Rt.get(e)) && io(a, e), n = (l.ownerDocument || l).createElement("link"), Gl(n);
                var f = n;
                return f._p = new Promise(function (i, c) { f.onload = i, f.onerror = c; }), $l(n, "link", a), t.state.loading |= 4, Of(n, u.precedence, l), t.instance = n;
            case "script": return n = ae(u.src), (e = l.querySelector(Fe(n))) ? (t.instance = e, Gl(e), e) : (a = u, (e = Rt.get(n)) && (a = x({}, u), co(a, e)), l = l.ownerDocument || l, e = l.createElement("script"), Gl(e), $l(e, "link", a), l.head.appendChild(e), t.instance = e);
            case "void": return null;
            default: throw Error(h(443, t.type));
        }
    else
        t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Of(a, u.precedence, l)); return t.instance; }
    function Of(l, t, u) { for (var a = u.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), e = a.length ? a[a.length - 1] : null, n = e, f = 0; f < a.length; f++) {
        var i = a[f];
        if (i.dataset.precedence === t)
            n = i;
        else if (n !== e)
            break;
    } n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = u.nodeType === 9 ? u.head : u, t.insertBefore(l, t.firstChild)); }
    function io(l, t) { l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title); }
    function co(l, t) { l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity); }
    var Af = null;
    function Ud(l, t, u) { if (Af === null) {
        var a = new Map, e = Af = new Map;
        e.set(u, a);
    }
    else
        e = Af, a = e.get(u), a || (a = new Map, e.set(u, a)); if (a.has(l))
        return a; for (a.set(l, null), u = u.getElementsByTagName(l), e = 0; e < u.length; e++) {
        var n = u[e];
        if (!(n[me] || n[xl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
            var f = n.getAttribute(t) || "";
            f = l + f;
            var i = a.get(f);
            i ? i.push(n) : a.set(f, [n]);
        }
    } return a; }
    function oo(l, t, u) { l = l.ownerDocument || l, l.head.insertBefore(u, t === "title" ? l.querySelector("head > title") : null); }
    function V1(l, t, u) { if (u === 1 || t.itemProp != null)
        return !1; switch (l) {
        case "meta":
        case "title": return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
        case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
            return !0;
    } return !1; }
    function Cd(l, t) { return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy"; }
    function Rd(l) { return !(l.type === "stylesheet" && (l.state.loading & 3) === 0); }
    function Hd(l) { return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25; }
    function qd(l, t) { typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Hd(t), l.suspenseyImages.push(t)), l = K1.bind(l), t.decode().then(l, l)); }
    function x1(l, t, u, a) { if (u.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (u.state.loading & 4) === 0) {
        if (u.instance === null) {
            var e = ue(a.href), n = t.querySelector(We(e));
            if (n) {
                t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ke.bind(l), t.then(l, l)), u.state.loading |= 4, u.instance = n, Gl(n);
                return;
            }
            n = t.ownerDocument || t, a = Dd(a), (e = Rt.get(e)) && io(a, e), n = n.createElement("link"), Gl(n);
            var f = n;
            f._p = new Promise(function (i, c) { f.onload = i, f.onerror = c; }), $l(n, "link", a), u.instance = n;
        }
        l.stylesheets === null && (l.stylesheets = new Map), l.stylesheets.set(u, t), (t = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = ke.bind(l), t.addEventListener("load", u), t.addEventListener("error", u));
    } }
    var Nf = 0;
    function L1(l, t) { return l.stylesheets && l.count === 0 && Mf(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function (u) { var a = setTimeout(function () { if (l.stylesheets && Mf(l, l.stylesheets), l.unsuspend) {
        var n = l.unsuspend;
        l.unsuspend = null, n();
    } }, 6e4 + t); 0 < l.imgBytes && Nf === 0 && (Nf = 62500 * c1()); var e = setTimeout(function () { if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Mf(l, l.stylesheets), l.unsuspend)) {
        var n = l.unsuspend;
        l.unsuspend = null, n();
    } }, (l.imgBytes > Nf ? 50 : 800) + t); return l.unsuspend = u, function () { l.unsuspend = null, clearTimeout(a), clearTimeout(e); }; } : null; }
    function Yd(l) { if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
        if (l.stylesheets)
            Mf(l, l.stylesheets);
        else if (l.unsuspend) {
            var t = l.unsuspend;
            l.unsuspend = null, t();
        }
    } }
    function ke() { this.count--, Yd(this); }
    function K1() { this.imgCount--, Yd(this); }
    var Df = null;
    function Mf(l, t) { l.stylesheets = null, l.unsuspend !== null && (l.count++, Df = new Map, t.forEach(J1, l), Df = null, ke.call(l)); }
    function J1(l, t) { if (!(t.state.loading & 4)) {
        var u = Df.get(l);
        if (u)
            var a = u.get(null);
        else {
            u = new Map, Df.set(l, u);
            for (var e = l.querySelectorAll("link[data-precedence],style[data-precedence]"), n = 0; n < e.length; n++) {
                var f = e[n];
                (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (u.set(f.dataset.precedence, f), a = f);
            }
            a && u.set(null, a);
        }
        e = t.instance, f = e.getAttribute("data-precedence"), n = u.get(f) || a, n === a && u.set(null, e), u.set(f, e), this.count++, a = ke.bind(this), e.addEventListener("load", a), e.addEventListener("error", a), n ? n.parentNode.insertBefore(e, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(e, l.firstChild)), t.state.loading |= 4;
    } }
    var ee = { $$typeof: Bl, Provider: null, Consumer: null, _currentValue: lu, _currentValue2: lu, _threadCount: 0 };
    function w1(l, t, u, a, e, n, f, i, c) { this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = xf(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = xf(0), this.hiddenUpdates = xf(null), this.identifierPrefix = a, this.onUncaughtError = e, this.onCaughtError = n, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = new Map; }
    function pd(l, t, u, a, e, n, f, i, c, y, g, E) { return l = new w1(l, t, u, f, c, y, g, E, i), t = 1, n === !0 && (t |= 24), n = ft(3, null, null, t), l.current = n, n.stateNode = l, t = Oi(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = { element: a, isDehydrated: u, cache: t }, Mi(n), l; }
    function Bd(l) { return l ? (l = Ca, l) : Ca; }
    function Gd(l, t, u, a, e, n) { e = Bd(e), a.context === null ? a.context = e : a.pendingContext = e, a = Du(t), a.payload = { element: u }, n = n === void 0 ? null : n, n !== null && (a.callback = n), u = Mu(l, a, t), u !== null && (vt(u, l, t), Me(u, l, t)); }
    function Xd(l, t) { if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
        var u = l.retryLane;
        l.retryLane = u !== 0 && u < t ? u : t;
    } }
    function vo(l, t) { Xd(l, t), (l = l.alternate) && Xd(l, t); }
    function Qd(l) { if (l.tag === 13 || l.tag === 31) {
        var t = Iu(l, 67108864);
        t !== null && vt(t, l, 67108864), vo(l, 67108864);
    } }
    function jd(l) { if (l.tag === 13 || l.tag === 31) {
        var t = Et();
        t = Lf(t);
        var u = Iu(l, t);
        u !== null && vt(u, l, t), vo(l, t);
    } }
    var ne = !0;
    function $1(l, t, u, a) { var e = M.T; M.T = null; var n = X.p; try {
        X.p = 2, mo(l, t, u, a);
    }
    finally {
        X.p = n, M.T = e;
    } }
    function W1(l, t, u, a) { var e = M.T; M.T = null; var n = X.p; try {
        X.p = 8, mo(l, t, u, a);
    }
    finally {
        X.p = n, M.T = e;
    } }
    function mo(l, t, u, a) { if (ne) {
        var e = yo(a);
        if (e === null)
            Jc(l, t, a, Uf, u), Vd(l, a);
        else if (k1(e, l, t, u, a))
            a.stopPropagation();
        else if (Vd(l, a), t & 4 && -1 < F1.indexOf(l)) {
            for (; e !== null;) {
                var n = Ta(e);
                if (n !== null)
                    switch (n.tag) {
                        case 3:
                            if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                                var f = wu(n.pendingLanes);
                                if (f !== 0) {
                                    var i = n;
                                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; f;) {
                                        var c = 1 << 31 - yt(f);
                                        i.entanglements[1] |= c, f &= ~c;
                                    }
                                    It(n), (nl & 6) === 0 && (sf = mt() + 500, Le(0));
                                }
                            }
                            break;
                        case 31:
                        case 13: i = Iu(n, 2), i !== null && vt(i, n, 2), gf(), vo(n, 2);
                    }
                if (n = yo(a), n === null && Jc(l, t, a, Uf, u), n === e)
                    break;
                e = n;
            }
            e !== null && a.stopPropagation();
        }
        else
            Jc(l, t, a, null, u);
    } }
    function yo(l) { return l = kf(l), so(l); }
    var Uf = null;
    function so(l) { if (Uf = null, l = $u(l), l !== null) {
        var t = L(l);
        if (t === null)
            l = null;
        else {
            var u = t.tag;
            if (u === 13) {
                if (l = El(t), l !== null)
                    return l;
                l = null;
            }
            else if (u === 31) {
                if (l = _(t), l !== null)
                    return l;
                l = null;
            }
            else if (u === 3) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                    return t.tag === 3 ? t.stateNode.containerInfo : null;
                l = null;
            }
            else
                t !== l && (l = null);
        }
    } return Uf = l, null; }
    function Zd(l) { switch (l) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart": return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave": return 8;
        case "message": switch (cy()) {
            case No: return 2;
            case Do: return 8;
            case fn:
            case oy: return 32;
            case Mo: return 268435456;
            default: return 32;
        }
        default: return 32;
    } }
    var ro = !1, ju = null, Zu = null, Vu = null, Ie = new Map, Pe = new Map, xu = [], F1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Vd(l, t) { switch (l) {
        case "focusin":
        case "focusout":
            ju = null;
            break;
        case "dragenter":
        case "dragleave":
            Zu = null;
            break;
        case "mouseover":
        case "mouseout":
            Vu = null;
            break;
        case "pointerover":
        case "pointerout":
            Ie.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture": Pe.delete(t.pointerId);
    } }
    function ln(l, t, u, a, e, n) { return l === null || l.nativeEvent !== n ? (l = { blockedOn: t, domEventName: u, eventSystemFlags: a, nativeEvent: n, targetContainers: [e] }, t !== null && (t = Ta(t), t !== null && Qd(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, e !== null && t.indexOf(e) === -1 && t.push(e), l); }
    function k1(l, t, u, a, e) { switch (t) {
        case "focusin": return ju = ln(ju, l, t, u, a, e), !0;
        case "dragenter": return Zu = ln(Zu, l, t, u, a, e), !0;
        case "mouseover": return Vu = ln(Vu, l, t, u, a, e), !0;
        case "pointerover":
            var n = e.pointerId;
            return Ie.set(n, ln(Ie.get(n) || null, l, t, u, a, e)), !0;
        case "gotpointercapture": return n = e.pointerId, Pe.set(n, ln(Pe.get(n) || null, l, t, u, a, e)), !0;
    } return !1; }
    function xd(l) { var t = $u(l.target); if (t !== null) {
        var u = L(t);
        if (u !== null) {
            if (t = u.tag, t === 13) {
                if (t = El(u), t !== null) {
                    l.blockedOn = t, po(l.priority, function () { jd(u); });
                    return;
                }
            }
            else if (t === 31) {
                if (t = _(u), t !== null) {
                    l.blockedOn = t, po(l.priority, function () { jd(u); });
                    return;
                }
            }
            else if (t === 3 && u.stateNode.current.memoizedState.isDehydrated) {
                l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
                return;
            }
        }
    } l.blockedOn = null; }
    function Cf(l) { if (l.blockedOn !== null)
        return !1; for (var t = l.targetContainers; 0 < t.length;) {
        var u = yo(l.nativeEvent);
        if (u === null) {
            u = l.nativeEvent;
            var a = new u.constructor(u.type, u);
            Ff = a, u.target.dispatchEvent(a), Ff = null;
        }
        else
            return t = Ta(u), t !== null && Qd(t), l.blockedOn = u, !1;
        t.shift();
    } return !0; }
    function Ld(l, t, u) { Cf(l) && u.delete(t); }
    function I1() { ro = !1, ju !== null && Cf(ju) && (ju = null), Zu !== null && Cf(Zu) && (Zu = null), Vu !== null && Cf(Vu) && (Vu = null), Ie.forEach(Ld), Pe.forEach(Ld); }
    function Rf(l, t) { l.blockedOn === t && (l.blockedOn = null, ro || (ro = !0, O.unstable_scheduleCallback(O.unstable_NormalPriority, I1))); }
    var Hf = null;
    function Kd(l) { Hf !== l && (Hf = l, O.unstable_scheduleCallback(O.unstable_NormalPriority, function () { Hf === l && (Hf = null); for (var t = 0; t < l.length; t += 3) {
        var u = l[t], a = l[t + 1], e = l[t + 2];
        if (typeof a != "function") {
            if (so(a || u) === null)
                continue;
            break;
        }
        var n = Ta(u);
        n !== null && (l.splice(t, 3), t -= 3, Wi(n, { pending: !0, data: e, method: u.method, action: a }, a, e));
    } })); }
    function fe(l) { function t(c) { return Rf(c, l); } ju !== null && Rf(ju, l), Zu !== null && Rf(Zu, l), Vu !== null && Rf(Vu, l), Ie.forEach(t), Pe.forEach(t); for (var u = 0; u < xu.length; u++) {
        var a = xu[u];
        a.blockedOn === l && (a.blockedOn = null);
    } for (; 0 < xu.length && (u = xu[0], u.blockedOn === null);)
        xd(u), u.blockedOn === null && xu.shift(); if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
        for (a = 0; a < u.length; a += 3) {
            var e = u[a], n = u[a + 1], f = e[nt] || null;
            if (typeof n == "function")
                f || Kd(u);
            else if (f) {
                var i = null;
                if (n && n.hasAttribute("formAction")) {
                    if (e = n, f = n[nt] || null)
                        i = f.formAction;
                    else if (so(e) !== null)
                        continue;
                }
                else
                    i = f.action;
                typeof i == "function" ? u[a + 1] = i : (u.splice(a, 3), a -= 3), Kd(u);
            }
        } }
    function Jd() { function l(n) { n.canIntercept && n.info === "react-transition" && n.intercept({ handler: function () { return new Promise(function (f) { return e = f; }); }, focusReset: "manual", scroll: "manual" }); } function t() { e !== null && (e(), e = null), a || setTimeout(u, 20); } function u() { if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, { state: n.getState(), info: "react-transition", history: "replace" });
    } } if (typeof navigation == "object") {
        var a = !1, e = null;
        return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(u, 100), function () { a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), e !== null && (e(), e = null); };
    } }
    function ho(l) { this._internalRoot = l; }
    qf.prototype.render = ho.prototype.render = function (l) { var t = this._internalRoot; if (t === null)
        throw Error(h(409)); var u = t.current, a = Et(); Gd(u, a, l, t, null, null); }, qf.prototype.unmount = ho.prototype.unmount = function () { var l = this._internalRoot; if (l !== null) {
        this._internalRoot = null;
        var t = l.containerInfo;
        Gd(l.current, 2, null, l, null, null), gf(), t[Sa] = null;
    } };
    function qf(l) { this._internalRoot = l; }
    qf.prototype.unstable_scheduleHydration = function (l) { if (l) {
        var t = Yo();
        l = { blockedOn: null, target: l, priority: t };
        for (var u = 0; u < xu.length && t !== 0 && t < xu[u].priority; u++)
            ;
        xu.splice(u, 0, l), u === 0 && xd(l);
    } };
    var wd = Tl.version;
    if (wd !== "19.3.1")
        throw Error(h(527, wd, "19.3.1"));
    X.findDOMNode = function (l) { var t = l._reactInternals; if (t === void 0)
        throw typeof l.render == "function" ? Error(h(188)) : (l = Object.keys(l).join(","), Error(h(268, l))); return l = K(t), l = l !== null ? U(l) : null, l = l === null ? null : l.stateNode, l; };
    var P1 = { bundleType: 0, version: "19.3.1", rendererPackageName: "react-dom", currentDispatcherRef: M, reconcilerVersion: "19.3.1" };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Yf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Yf.isDisabled && Yf.supportsFiber)
            try {
                ce = Yf.inject(P1), dt = Yf;
            }
            catch { }
    }
    return un.createRoot = function (l, t) { if (!j(l))
        throw Error(h(299)); var u = !1, a = "", e = Bv, n = Gv, f = Xv; return t != null && (t.unstable_strictMode === !0 && (u = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (e = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = pd(l, 1, !1, null, null, u, a, null, e, n, f, Jd), l[Sa] = t.current, Kc(l), new ho(t); }, un.hydrateRoot = function (l, t, u) { if (!j(l))
        throw Error(h(299)); var a = !1, e = "", n = Bv, f = Gv, i = Xv, c = null; return u != null && (u.unstable_strictMode === !0 && (a = !0), u.identifierPrefix !== void 0 && (e = u.identifierPrefix), u.onUncaughtError !== void 0 && (n = u.onUncaughtError), u.onCaughtError !== void 0 && (f = u.onCaughtError), u.onRecoverableError !== void 0 && (i = u.onRecoverableError), u.formState !== void 0 && (c = u.formState)), t = pd(l, 1, !0, t, u ?? null, a, e, c, n, f, i, Jd), t.context = Bd(null), u = t.current, a = Et(), a = Lf(a), e = Du(a), e.callback = null, Mu(u, e, a), u = a, t.current.lanes = u, ve(t, u), It(t), l[Sa] = t.current, Kc(l), new qf(t); }, un.version = "19.3.1", un;
}
var ay;
function mr() { if (ay)
    return To.exports; ay = 1; function O() { if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O);
    }
    catch (Tl) {
        console.error(Tl);
    } } return O(), To.exports = vr(), To.exports; }
var rr = mr();
function dr(O, Tl, k = !1) { const h = Tl.getBoundingClientRect(), j = document.documentElement, L = Math.max(0, j.clientHeight - h.bottom - 12), El = Math.max(0, h.top - 12), _ = k || L >= Math.min(200, El), dl = Math.min(j.clientWidth - 16, Math.max(h.width, k ? 56 : 160)); Object.assign(O.style, { left: `${Math.max(8, Math.min(h.left, j.clientWidth - dl - 8))}px`, width: `${dl}px`, maxHeight: `${Math.min(k ? 148 : 240, _ ? L : El)}px`, top: _ ? `${h.bottom + 4}px` : "auto", bottom: _ ? "auto" : `${j.clientHeight - h.top + 4}px` }); }
const ey = O => O.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
function hr() { let O, Tl = 0; function k(_, dl = "") { O?.(); const K = document.createElement("div"), U = document.createElement("div"), S = document.createElement("input"), Y = _.getAttribute("aria-label") || _.labels?.[0]?.textContent?.trim() || _.title || "Selecionar opção", _l = _.hasAttribute("data-dropdown-compact") || /^(dia|mês|mes|ano|período)\b/i.test(Y); K.className = "infopatri-options", K.id = `infopatri-options-${++Tl}`, K.popover = "auto", U.className = "dropdown-list", U.id = `${K.id}-list`, U.setAttribute("role", "listbox"), U.setAttribute("aria-label", Y), _l && (K.dataset.compact = ""); const Il = ["aria-expanded", "aria-controls", "aria-activedescendant"].map(R => [R, _.getAttribute(R)]); _.setAttribute("aria-expanded", "true"), _.setAttribute("aria-controls", U.id), _.dataset.dropdownOpen = ""; let Ol = -1, cl = !1; const Zl = !_l && _.options.length > 7; S.className = "dropdown-search", S.type = "search", S.placeholder = "Buscar…", S.setAttribute("aria-label", `Buscar em ${Y}`), S.value = dl; const Fl = () => [...K.querySelectorAll('[role="option"]:not(:disabled)')]; function Pl() { if (!_.isConnected || _.matches(":disabled") || !_.getClientRects().length || _.closest("[hidden],dialog:not([open])")) {
    pl();
    return;
} dr(K, _, _l); } function pl(R = !1) { if (!cl) {
    cl = !0, P.disconnect(), window.removeEventListener("resize", Pl), document.removeEventListener("scroll", Pl, !0), _.removeEventListener("keydown", x), _.removeEventListener("change", ql), K.isConnected && K.hidePopover(), K.remove(), delete _.dataset.dropdownOpen;
    for (const [I, Dl] of Il)
        Dl === null ? _.removeAttribute(I) : _.setAttribute(I, Dl);
    O = void 0, R && _.isConnected && _.focus({ preventScroll: !0 });
} } function zt(R) { _.value = R.value, pl(!0), _.dispatchEvent(new Event("input", { bubbles: !0 })), _.dispatchEvent(new Event("change", { bubbles: !0 })); } function ql() { Ol = -1, _.removeAttribute("aria-activedescendant"), K.querySelectorAll("button,p").forEach(R => R.remove()); for (const R of _.options) {
    if (R.hidden || !ey(R.label).includes(ey(S.value)))
        continue;
    const I = document.createElement("button");
    I.type = "button", I.setAttribute("role", "option"), I.tabIndex = -1, I.id = `${K.id}-${R.index}`, I.textContent = R.label, I.setAttribute("aria-selected", String(R.selected)), I.disabled = R.disabled || R.parentElement instanceof HTMLOptGroupElement && R.parentElement.disabled, I.addEventListener("pointerdown", Dl => Dl.preventDefault()), I.addEventListener("click", () => zt(R)), U.append(I);
} if (!K.querySelector("button")) {
    const R = document.createElement("p");
    R.className = "dropdown-empty", R.textContent = "Nenhum resultado", U.append(R);
} Pl(); } function x(R) { if (["ArrowDown", "ArrowUp", "Home", "End"].includes(R.key)) {
    if (R.target === S && (R.key === "Home" || R.key === "End"))
        return;
    R.preventDefault(), R.stopPropagation();
    const I = Fl();
    Ol = R.key === "Home" ? 0 : R.key === "End" ? I.length - 1 : Ol < 0 ? R.key === "ArrowDown" ? 0 : I.length - 1 : Math.max(0, Math.min(I.length - 1, Ol + (R.key === "ArrowDown" ? 1 : -1)));
    for (const [lt, Qt] of I.entries())
        Qt.classList.toggle("is-active", lt === Ol);
    const Dl = I[Ol];
    Dl && ((Zl ? S : _).setAttribute("aria-activedescendant", Dl.id), Dl.scrollIntoView({ block: "nearest" }));
}
else
    R.key === "Enter" || R.key === " " && !Zl ? (R.preventDefault(), R.stopPropagation(), Fl()[Ol]?.click()) : R.key === "Escape" ? (R.preventDefault(), R.stopPropagation(), pl(!0)) : R.key === "Tab" && (R.target === S && _.focus({ preventScroll: !0 }), pl()); } const P = new MutationObserver(R => { if (!_.isConnected || _.matches(":disabled")) {
    pl();
    return;
} R.some(I => I.target === _ || _.contains(I.target)) ? ql() : Pl(); }); (_.closest("dialog") || document.body).append(K), Zl && (K.append(S), S.setAttribute("role", "combobox"), S.setAttribute("aria-expanded", "true"), S.setAttribute("aria-controls", U.id), S.setAttribute("aria-autocomplete", "list"), S.addEventListener("input", ql)), K.append(U), K.addEventListener("keydown", x), _.addEventListener("keydown", x), K.addEventListener("toggle", () => { K.matches(":popover-open") || pl(); }), _.addEventListener("change", ql), ql(), K.showPopover(), Pl(), K.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }), Zl ? S.focus({ preventScroll: !0 }) : _.focus({ preventScroll: !0 }), P.observe(document.body, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["disabled", "hidden", "open", "label", "selected"] }), window.addEventListener("resize", Pl), document.addEventListener("scroll", Pl, !0), O = () => pl(); } const h = _ => _ instanceof HTMLSelectElement && !_.multiple && _.size <= 1 && !_.matches(":disabled"), j = _ => { if (!h(_.target))
    return; _.preventDefault(); const dl = _.target; dl.hasAttribute("data-dropdown-open") ? O?.() : k(dl); }, L = _ => { h(_.target) && _.preventDefault(); }, El = _ => { !h(_.target) || _.target.hasAttribute("data-dropdown-open") || _.ctrlKey || _.metaKey || (["ArrowDown", "ArrowUp", "Enter", " "].includes(_.key) || _.key.length === 1) && (_.preventDefault(), k(_.target, _.key.length === 1 && _.key !== " " ? _.key : "")); }; return document.addEventListener("pointerdown", L, !0), document.addEventListener("mousedown", L, !0), document.addEventListener("click", j, !0), document.addEventListener("keydown", El, !0), () => { O?.(), document.removeEventListener("pointerdown", L, !0), document.removeEventListener("mousedown", L, !0), document.removeEventListener("click", j, !0), document.removeEventListener("keydown", El, !0); }; }
export { or as a, rr as c, sr as e, hr as i, yr as j, dr as p, nr as r };
