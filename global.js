// if (window.location.pathname.includes('-')) history.replaceState(null, '', window.location.pathname.replace(/-/g, '/'));

const params = new URLSearchParams(window.location.search);
if (params.has('disable')) {
    document.documentElement.classList.add('ready', 'disable');
} else if (!params.has('dev') && Object.fromEntries(document.cookie.split('; ').map(cookie => cookie.split('=')))['dev']) {
    params.set('dev', 'true');
    window.location.search = params.toString();
} else {
    var startTime = new Date().getTime();

    function resetTranslate() {
        var iframe = document.getElementsByClassName('goog-te-banner-frame')[0] || document.getElementById(':1.container');
        if (!iframe) return;
        var innerDoc = iframe.contentDocument || iframe.contentWindow.document;
        var restore_el = innerDoc.getElementsByTagName("button");
        for (var i = 0; i < restore_el.length; i++) {
            if (restore_el[i].id.indexOf("restore") >= 0) {
                restore_el[i].click();
                return;
            };
        };
    };

    async function onReady(callback) {
        function waitForCondition(checkFn, timeout = 2000, interval = 100) {
            return new Promise(resolve => {
                try {
                    if (checkFn()) return resolve(true);
                } catch (e) { };
                const stop = () => {
                    clearInterval(iv);
                    clearTimeout(to);
                    resolve(false);
                };
                const iv = setInterval(() => {
                    try {
                        if (checkFn()) {
                            stop();
                            resolve(true);
                        };
                    } catch (e) { };
                }, interval);
                const to = setTimeout(stop, timeout);
            });
        };
        if (document.readyState !== 'complete') {
            const loadPromise = new Promise(resolve => window.addEventListener('load', resolve, { once: true }));
            await Promise.race([loadPromise, new Promise(r => setTimeout(r, 1500))]);
        };
        await waitForCondition(() => {
            return !!document.querySelector('#GoogleTranslate, .calendar-event, .slick-slide, .ss-alert-modal-svg-container');
        }, 2000, 100);
        try {
            await callback();
        } catch (e) {
            console.error(e);
        };
    };

    function nextFrame() { return new Promise(resolve => requestAnimationFrame(resolve)); };

    function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); };

    function QRCode(r) {
        var n, t, o, e, a = [], f = [], i = Math.max, u = Math.min, h = Math.abs, v = Math.ceil, c = /^[0-9]*$/, s = /^[A-Z0-9 $%*+.\/:-]*$/, l = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:", g = [[-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28], [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30], [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]], d = [[-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25], [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49], [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68], [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]], m = { L: [0, 1], M: [1, 0], Q: [2, 3], H: [3, 2] }, p = function (r, n) { for (var t = 0, o = 8; o--;)t = t << 1 ^ 285 * (t >>> 7) ^ (n >>> o & 1) * r; return t }, C = function (r, n) { for (var t = [], o = r.length, e = o; e;)for (var a = r[o - e--] ^ t.shift(), f = n.length; f--;)t[f] ^= p(n[f], a); return t }, w = function (r) { for (var n = [function () { return 0 == (t + o) % 2 }, function () { return 0 == t % 2 }, function () { return 0 == o % 3 }, function () { return 0 == (t + o) % 3 }, function () { return 0 == ((t / 2 | 0) + (o / 3 | 0)) % 2 }, function () { return 0 == t * o % 2 + t * o % 3 }, function () { return 0 == (t * o % 2 + t * o % 3) % 2 }, function () { return 0 == ((t + o) % 2 + t * o % 3) % 2 }][r], t = e; t--;)for (var o = e; o--;)f[t][o] || (a[t][o] ^= n()) }, b = function () { for (var r = function (r, n) { n[6] || (r += e), n.shift(), n.push(r) }, n = function (n, o, a) { return n && (r(o, a), o = 0), r(o += e, a), t(a) }, t = function (r) { var n = r[5], t = n > 0 && r[4] == n && r[3] == 3 * n && r[2] == n && r[1] == n; return (t && r[6] >= 4 * n && r[0] >= n ? 1 : 0) + (t && r[0] >= 4 * n && r[6] >= n ? 1 : 0) }, o = 0, f = e * e, i = 0, u = e; u--;) { for (var c = [0, 0, 0, 0, 0, 0, 0], s = [0, 0, 0, 0, 0, 0, 0], l = !1, g = !1, d = 0, m = 0, p = e; p--;) { a[u][p] == l ? 5 == ++d ? o += 3 : d > 5 && o++ : (r(d, c), o += 40 * t(c), d = 1, l = a[u][p]), a[p][u] == g ? 5 == ++m ? o += 3 : m > 5 && o++ : (r(m, s), o += 40 * t(s), m = 1, g = a[p][u]); var C = a[u][p]; C && i++, p && u && C == a[u][p - 1] && C == a[u - 1][p] && C == a[u - 1][p - 1] && (o += 3) } o += 40 * n(l, d, c) + 40 * n(g, m, s) } return o += 10 * (v(h(20 * i - 10 * f) / f) - 1) }, A = function (r, n, t) { for (; n--;)t.push(r >>> n & 1) }, M = function (r, n) { return r.numBitsCharCount[(n + 7) / 17 | 0] }, B = function (r, n) { return 0 != (r >>> n & 1) }, x = function (r, n) { for (var t = 0, o = r.length; o--;) { var e = r[o], a = M(e, n); if (1 << a <= e.numChars) return 1 / 0; t += 4 + a + e.bitData.length } return t }, D = function (r) { if (r < 1 || r > 40) throw "Version number out of range"; var n = (16 * r + 128) * r + 64; if (r >= 2) { var t = r / 7 | 2; n -= (25 * t - 10) * t - 55, r >= 7 && (n -= 36) } return n }, I = function (r, n) { for (var t = 2; -2 <= t; t--)for (var o = 2; -2 <= o; o--)E(r + o, n + t, 1 != i(h(o), h(t))) }, H = function (r, n) { for (var t = 4; -4 <= t; t--)for (var o = 4; -4 <= o; o--) { var a = i(h(o), h(t)), f = r + o, u = n + t; 0 <= f && f < e && 0 <= u && u < e && E(f, u, 2 != a && 4 != a) } }, $ = function (r) { for (var n = t[1] << 3 | r, o = n, a = 10; a--;)o = o << 1 ^ 1335 * (o >>> 9); var f = 21522 ^ (n << 10 | o); if (f >>> 15 != 0) throw "Assertion error"; for (a = 0; a <= 5; a++)E(8, a, B(f, a)); E(8, 7, B(f, 6)), E(8, 8, B(f, 7)), E(7, 8, B(f, 8)); for (a = 9; a < 15; a++)E(14 - a, 8, B(f, a)); for (a = 0; a < 8; a++)E(e - 1 - a, 8, B(f, a)); for (a = 8; a < 15; a++)E(8, e - 15 + a, B(f, a)); E(8, e - 8, 1) }, O = function () { for (var r = e; r--;)E(6, r, 0 == r % 2), E(r, 6, 0 == r % 2); for (var t = function () { var r = []; if (n > 1) for (var t = 2 + (n / 7 | 0), o = 32 == n ? 26 : 2 * v((e - 13) / (2 * t - 2)); t--;)r[t] = t * o + 6; return r }(), o = r = t.length; o--;)for (var a = r; a--;)0 == a && 0 == o || 0 == a && o == r - 1 || a == r - 1 && 0 == o || I(t[a], t[o]); H(3, 3), H(e - 4, 3), H(3, e - 4), $(0), function () { if (!(7 > n)) { for (var r = n, t = 12; t--;)r = r << 1 ^ 7973 * (r >>> 11); var o = n << 12 | r; if (t = 18, o >>> 18 != 0) throw "Assertion error"; for (; t--;) { var a = e - 11 + t % 3, f = t / 3 | 0, i = B(o, t); E(a, f, i), E(f, a, i) } } }() }, Q = function (r) { if (r.length != V(n, t)) throw "Invalid argument"; for (var o = d[t[0]][n], e = g[t[0]][n], a = D(n) / 8 | 0, f = o - a % o, i = a / o | 0, u = [], h = function (r) { var n = 1, t = []; t[r - 1] = 1; for (var o = 0; o < r; o++) { for (var e = 0; e < r; e++)t[e] = p(t[e], n) ^ t[e + 1]; n = p(n, 2) } return t }(e), v = 0, c = 0; v < o; v++) { var s = r.slice(c, c + i - e + (v < f ? 0 : 1)); c += s.length; var l = C(s, h); v < f && s.push(0), u.push(s.concat(l)) } var m = []; for (v = 0; v < u[0].length; v++)for (var w = 0; w < u.length; w++)(v != i - e || w >= f) && m.push(u[w][v]); return m }, S = function (r) { for (var n = [], t = (r = encodeURI(r), 0); t < r.length; t++)"%" != r.charAt(t) ? n.push(r.charCodeAt(t)) : (n.push(parseInt(r.substr(t + 1, 2), 16)), t += 2); return n }, V = function (r, n) { return (D(r) / 8 | 0) - g[n[0]][r] * d[n[0]][r] }, E = function (r, n, t) { a[n][r] = t ? 1 : 0, f[n][r] = 1 }, R = function (r) { for (var n = [], t = 0, o = r; t < o.length; t++) { var e = o[t]; A(e, 8, n) } return { modeBits: 4, numBitsCharCount: [8, 16, 16], numChars: r.length, bitData: n } }, Z = function (r) { if (!c.test(r)) throw "String contains non-numeric characters"; for (var n = [], t = 0; t < r.length;) { var o = u(r.length - t, 3); A(parseInt(r.substr(t, o), 10), 3 * o + 1, n), t += o } return { modeBits: 1, numBitsCharCount: [10, 12, 14], numChars: r.length, bitData: n } }, z = function (r) { if (!s.test(r)) throw "String contains unencodable characters in alphanumeric mode"; var n, t = []; for (n = 0; n + 2 <= r.length; n += 2) { var o = 45 * l.indexOf(r.charAt(n)); o += l.indexOf(r.charAt(n + 1)), A(o, 11, t) } return n < r.length && A(l.indexOf(r.charAt(n)), 6, t), { modeBits: 2, numBitsCharCount: [9, 11, 13], numChars: r.length, bitData: t } }, L = function (r, n, t, o) { var e = function (r) { return "" == r ? [] : c.test(r) ? [Z(r)] : s.test(r) ? [z(r)] : [R(S(r))] }(r); return U(e, n, t, o) }, N = function (r, i, u, h) { t = i, o = h; for (var v = e = 4 * (n = r) + 17; v--;)a[v] = [], f[v] = []; if (O(), function (r) { for (var n = 0, t = 1, o = e - 1, i = o; i > 0; i -= 2) { 6 == i && --i; for (var u = 0 > (t = -t) ? o : 0, h = 0; h < e; ++h) { for (var v = i; v > i - 2; --v)f[u][v] || (a[u][v] = B(r[n >>> 3], 7 - (7 & n)), ++n); u += t } } }(Q(u)), 0 > o) { var c = 1e9; for (v = 8; v--;) { w(v), $(v); var s = b(); c > s && (c = s, o = v), w(v) } } w(o), $(o), f = [] }, U = function (r, n, t, o, e, a) { if (void 0 === e && (e = 1), void 0 === a && (a = 40), void 0 === o && (o = -1), void 0 === t && (t = !0), !(1 <= e && e <= a && a <= 40) || o < -1 || o > 7) throw "Invalid value"; for (var f = [], i = 236, h = [], v = e; ;) { var c = x(r, v); if (c <= 8 * V(v, n)) break; if (v >= a) throw "Data too long"; v++ } if (t) for (var s = (l = [m.H, m.Q, m.M]).length; s--;)c <= 8 * V(v, l[s]) && (n = l[s]); for (var l = 0; l < r.length; l++) { var g = r[l]; A(g.modeBits, 4, f), A(g.numChars, M(g, v), f); for (var d = 0, p = g.bitData; d < p.length; d++)f.push(p[d]) } if (f.length != c) throw "Assertion error"; var C = 8 * V(v, n); if (f.length > C) throw "Assertion error"; if (A(0, u(4, C - f.length), f), A(0, (8 - f.length % 8) % 8, f), f.length % 8 != 0) throw "Assertion error"; for (; f.length < C;)A(i, 8, f), i ^= 253; for (s = f.length; s--;)h[s >>> 3] |= f[s] << 7 - (7 & s); return N(v, n, h, o) }; return function () { function n(r) { return /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(r) } function t(r, n) { for (var t in r = document.createElementNS(s, r), n || {}) r.setAttribute(t, n[t]); return r } var o, f, i, u, v, c, s = "http://www.w3.org/2000/svg", l = "", g = "string" == typeof r ? { msg: r } : r || {}, d = g.pal || ["#000"], p = h(g.dim) || 256, C = [1, 0, 0, 1, c = (c = h(g.pad)) > -1 ? c : 4, c], w = n(w = d[0]) ? w : "#000", b = n(b = d[1]) ? b : 0, A = g.vrb ? 0 : 1; for (L(g.msg || "", m[g.ecl] || m.M, 0 == g.ecb ? 0 : 1, g.mtx), v = e + 2 * c, i = e; i--;)for (u = 0, f = e; f--;)a[i][f] && (A ? (u++, a[i][f - 1] || (l += "M" + f + "," + i + "h" + u + "v1h-" + u + "v-1z", u = 0)) : l += "M" + f + "," + i + "h1v1h-1v-1z"); return o = t("svg", { viewBox: [0, 0, v, v].join(" "), width: p, height: p, fill: w, "shape-rendering": "crispEdges", xmlns: s, version: "1.1" }), b && o.appendChild(t("path", { fill: b, d: "M0,0V" + v + "H" + v + "V0H0Z" })), o.appendChild(t("path", { transform: "matrix(" + C + ")", d: l })), o }()
    };

    function svgDimensions(svg) {
        var w = parseFloat(svg.getAttribute('width'));
        var h = parseFloat(svg.getAttribute('height'));
        var vb = svg.getAttribute('viewBox');
        if ((!w || !h) && vb) {
            var p = vb.trim().split(/[\s,]+/).map(parseFloat);
            if (p.length === 4) {
                if (!w) w = p[2];
                if (!h) h = p[3];
            }
        }
        if (!w || !h) {
            try {
                var bb = svg.getBBox();
                if (!w) w = bb.width;
                if (!h) h = bb.height;
            } catch (e) { }
        }
        return { w: w || 300, h: h || 150 };
    };

    var header = null;
    var footer = null;
    var main = null;
    var feedback = null;
    var pageSections = [];
    var loggedInUser = {
        visitor: null,
        email: null,
        full_name: null,
    };
    var currentSlug = null;
    var currentSectionTimer = null;
    var intersecting = new Set();
    var languages = [];
    var changeIconInterval = null;

    var headerLoadInterval = setInterval(() => {
        header = document.querySelector('header');
        if (header) {
            clearInterval(headerLoadInterval);
        } else {
            return;
        };
        var nav = Array.from(header.querySelectorAll('nav')).filter(nav => nav.clientHeight).reverse()[0];
        var replaceCustomElements = null;

        onReady(async () => {
            try {
                try {
                    loggedInUser = JSON.parse(String('{' + (document.querySelector('.adminBar script') ? '\'' + document.querySelector('.adminBar script').innerText.trim().split(`visitor: {`)[1].split('}')[0].trim().replaceAll('  ', '').replaceAll('\n', ' ').slice(0, -1).replaceAll(', ', ', \'').replaceAll(':', '\':') : '') + '}').replaceAll('\'', '"'));
                } catch { };
                if (loggedInUser.full_name) {
                    document.documentElement.setAttribute('user', loggedInUser.full_name.split(' ').filter(a => a)[0]);
                    var greeting = 'Good evening';
                    var currentHour = new Date().getHours();
                    if (new Date().getDay() === 5) {
                        greeting = 'Happy Friday';
                    } else if ((currentHour >= 5) && (currentHour < 12)) {
                        greeting = 'Good morning';
                    } else if ((currentHour >= 12) && (currentHour < 18)) {
                        greeting = 'Good afternoon';
                    };
                    document.documentElement.setAttribute('greeting', greeting);
                };
                const tasks = [];
                function addTask(taskFactory) {
                    tasks.push(taskFactory);
                };
                // document.querySelector('header .ss-site-header-school-tagline').classList.add('customFont');
                // header.prepend(nav);
                // header.style.paddingTop = `${nav.clientHeight}px`;
                header.append(nav);
                if ((window.innerWidth > 1000) && header.querySelector('.ss-site-header-main-links-container .translate a')) {
                    nav.append(header.querySelector('.ss-site-header-main-links-container .translate a'));
                    for (var translate of header.querySelectorAll('.ss-site-header-main-links-container .translate')) translate.style.display = 'none';
                };
                if (window.innerWidth >= 1200) {
                    var searchBar = document.createElement('div');
                    searchBar.className = 'searchBar';
                    searchBar.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i><input type="text" placeholder="Search..." id="siteSearchInput" /><button id="siteSearchButton"><i class="fa-solid fa-arrow-right"></i></button>`;
                    header.querySelector('.ss-site-header-main-container').insertBefore(searchBar, header.querySelector('.ss-site-header-main-container').lastElementChild);
                    document.getElementById('siteSearchButton').addEventListener('click', () => {
                        var query = document.getElementById('siteSearchInput').value;
                        if (query) window.location.href = `/search?s=${encodeURIComponent(query)}`;
                    });
                    document.getElementById('siteSearchInput').addEventListener('keydown', (event) => {
                        if (event.key === 'Enter') document.getElementById('siteSearchButton').click();
                    });
                };
                if (window.innerWidth <= 1000) {
                    var nav2 = document.createElement('nav');
                    nav2.className = 'ss-site-header-main-links-container';
                    nav2.style.display = 'flex';
                    nav2.style.justifyContent = 'center';
                    for (var schoolLink of Array.from(document.querySelectorAll('#ss-schools-modal a')).sort((a, b) => a.innerText.localeCompare(b.innerText))) {
                        var newLink = schoolLink.cloneNode(true);
                        newLink.innerText = newLink.innerText.replace(' School', '').replace(' Avenue', ' Ave');
                        if (newLink.innerText.toLowerCase().includes('shaw')) newLink.classList.add('shaw');
                        if (newLink.innerText.toLowerCase().includes('clear')) newLink.classList.add('clearStream');
                        if (newLink.innerText.toLowerCase().includes('forest')) newLink.classList.add('forest');
                        nav2.append(newLink);
                    };
                    header.querySelector('.ss-site-header-main-container').appendChild(nav2);
                } else {
                    for (var nav2 of document.querySelectorAll('.ss-site-header-main-links-container')) {
                        for (var schoolLink of Array.from(document.querySelectorAll('#ss-schools-modal a')).sort((a, b) => b.innerText.localeCompare(a.innerText))) {
                            var newLink = schoolLink.cloneNode(true);
                            newLink.innerHTML = `<p>${newLink.innerText.replace(' School', '')}</p>`;
                            if (newLink.innerText.toLowerCase().includes('shaw')) newLink.classList.add('shaw');
                            if (newLink.innerText.toLowerCase().includes('clear')) newLink.classList.add('clearStream');
                            if (newLink.innerText.toLowerCase().includes('forest')) newLink.classList.add('forest');
                            nav2.prepend(newLink);
                        };
                    };
                };
                // var newLink = document.createElement('a');
                // newLink.className = 'ss-site-header-title-container';
                // newLink.href = '/';
                // newLink.append(...header.querySelectorAll('.ss-site-header-title-container *'));
                // header.querySelector('.ss-site-header-title-container').replaceWith(newLink);
                var breadcrumbs = document.querySelector('main > .row:has(.breadcrumb)');
                if (breadcrumbs) {
                    var breadcrumbsMargin = (document.body.clientWidth - breadcrumbs.clientWidth) / 2;
                    if (breadcrumbsMargin > 0) {
                        breadcrumbs.style.marginLeft = `-${breadcrumbsMargin}px`;
                        breadcrumbs.style.width = '100vw';
                    };
                };
                var fontN = 0;
                var headerN = 0;
                // const fontValues = ['', '1', '2', '3', '4'];
                const fontValues = ['', '1', '2'];
                const headerValues = ['', '1', '2', '3', '4', '5'];
                document.addEventListener('keydown', e => {
                    switch (e.key) {
                        case 'ArrowUp':
                            fontN = (fontN + 1) % fontValues.length;
                            updateAttribute('font', fontValues[fontN]);
                            break;
                        case 'ArrowDown':
                            fontN = (fontN - 1 + fontValues.length) % fontValues.length;
                            updateAttribute('font', fontValues[fontN]);
                            break;
                        case 'ArrowRight':
                            headerN = (headerN + 1) % headerValues.length;
                            updateAttribute('header', headerValues[headerN]);
                            break;
                        case 'ArrowLeft':
                            headerN = (headerN - 1 + headerValues.length) % headerValues.length;
                            updateAttribute('header', headerValues[headerN]);
                            break;
                    }
                });
                function updateAttribute(name, value) {
                    if (value === '') {
                        document.documentElement.removeAttribute(name);
                    } else {
                        document.documentElement.setAttribute(name, value);
                    };
                };
                if (document.querySelector('footer a')) document.querySelector('footer a').href = 'https://maps.app.goo.gl/TPDs2TqNehEzxuMY8';
                for (var btn of document.querySelectorAll('a.btn')) {
                    if (btn.querySelector('.ss-button-icon')) continue;
                    const icon = document.createElement('span');
                    icon.setAttribute('aria-hidden', 'true');
                    icon.className = 'ss-button-icon';
                    btn.appendChild(icon);
                };
                const bodyObserver = new MutationObserver(mutations => {
                    for (var mutation of mutations) {
                        for (var node of mutation.addedNodes) {
                            if (node.classList && node.classList.contains('modal-backdrop') && (document.querySelectorAll('.modal-backdrop').length > 1)) node.remove();
                        };
                    };
                });
                bodyObserver.observe(document.body, { childList: true });
                addTask(() => new Promise(resolve => {
                    var languagesInterval = setInterval(() => {
                        if (document.getElementById('GoogleTranslate')?.options.length) {
                            clearInterval(languagesInterval);
                            languages = Array.from(document.getElementById('GoogleTranslate').options).slice(1).map(option => {
                                return {
                                    'language': option.innerText,
                                    'code': option.value,
                                };
                            });
                            languages.push({
                                'language': 'English',
                                'code': '',
                            });
                            if (languages.find(lang => lang.code === 'nhe')) languages.find(lang => lang.code === 'nhe').language = 'Nahuatl';
                            for (var lang of languages) {
                                if (lang.language.includes('(') && lang.language.includes(')')) {
                                    const mainLanguage = lang.language.split('(')[0].trim();
                                    const subLanguage = lang.language.split('(')[1].split(')')[0].trim();
                                    lang.language = `${mainLanguage}, ${subLanguage}`;
                                } else if (lang.language.includes('(') || lang.language.includes(')')) {
                                    lang.language = lang.language.replace('(', '').replace(')', '').trim();
                                };
                            };
                            languages.sort((a, b) => {
                                if (a.code === '') return -1;
                                if (b.code === '') return 1;
                                if (a.code === 'es') return -1;
                                if (b.code === 'es') return 1;
                                if (a.code === 'ur') return -1;
                                if (b.code === 'ur') return 1;
                                if (a.code === 'pa') return -1;
                                if (b.code === 'pa') return 1;
                                if (a.code === 'pa-Arab') return -1;
                                if (b.code === 'pa-Arab') return 1;
                                if (a.code === 'tl') return -1;
                                if (b.code === 'tl') return 1;
                                if (a.code === 'ht') return -1;
                                if (b.code === 'ht') return 1;
                                if (a.code === 'mfe') return -1;
                                if (b.code === 'mfe') return 1;
                                if (a.code === 'crs') return -1;
                                if (b.code === 'crs') return 1;
                                return 0;
                            });
                            document.querySelectorAll('header .translate > a, header > nav:not(.ss-site-header-main-nav-mobile) > a:last-of-type').forEach(translateButton => {
                                var languageSelector = document.createElement('div');
                                languageSelector.className = 'languageSelector notranslate';
                                languageSelector.innerHTML = `<b>Site Language</b><input type="text" id="languageSearch" placeholder="Search languages..." /><div class="languageOptions">${languages.map(lang => `<span data-code="${lang.code}">${lang.language}</span>`).join('')}</div>`;
                                translateButton.parentElement.appendChild(languageSelector);
                                translateButton.addEventListener('click', (event) => {
                                    event.preventDefault();
                                    var languageSelector = translateButton.parentElement.querySelector('.languageSelector');
                                    languageSelector.classList.toggle('active');
                                    if (languageSelector.classList.contains('active')) setTimeout(() => {
                                        languageSelector.querySelector('#languageSearch').focus();
                                        languageSelector.scrollTop = 0;
                                    }, 100);
                                    document.querySelector('.pageSections')?.classList.remove('active');
                                });
                                translateButton.parentElement.querySelector('.languageSelector #languageSearch').addEventListener('input', (event) => {
                                    const searchTerm = event.target.value.toLowerCase();
                                    for (var option of translateButton.parentElement.querySelectorAll('.languageSelector .languageOptions span')) option.style.display = option.innerText.toLowerCase().includes(searchTerm) ? 'block' : 'none';
                                });
                                translateButton.parentElement.querySelectorAll('.languageSelector .languageOptions span').forEach(option => {
                                    if (option.getAttribute('data-code') === '') option.classList.add('active');
                                    option.addEventListener('click', () => {
                                        if (option.classList.contains('active')) return;
                                        option.classList.add('active');
                                        resetTranslate();
                                        if (option.getAttribute('data-code')) {
                                            document.getElementById('GoogleTranslate').value = option.getAttribute('data-code');
                                            document.getElementById('GoogleTranslate').dispatchEvent(new Event('change'));
                                            translateButton.parentElement.querySelector('.languageSelector').classList.remove('active');
                                        };
                                    });
                                });
                            });
                            document.addEventListener('click', (event) => {
                                if (!event.target.closest('.languageSelector') && !event.target.closest('header .translate > a, header > nav:not(.ss-site-header-main-nav-mobile) > a:last-of-type')) for (var languageSelector of document.querySelectorAll('.languageSelector')) languageSelector.classList.remove('active');
                            });
                            document.addEventListener('keydown', (event) => {
                                if (event.key === 'Escape') for (var languageSelector of document.querySelectorAll('.languageSelector')) languageSelector.classList.remove('active');
                            });
                            const htmlObserver = new MutationObserver(mutations => {
                                for (var mutation of mutations) {
                                    if (mutation.attributeName !== 'lang') continue;
                                    var langCode = document.documentElement.getAttribute('lang');
                                    var langName = languages.find(lang => lang.code === langCode)?.language || langCode;
                                    console.log(`Language changing to ${langName} (${langCode})`);
                                    for (var el of document.querySelectorAll('[lang]:not(html), a:not([tabindex]), img[alt]')) el.style.display = '';
                                    if ((langCode !== 'auto') && (langCode !== 'en') && (langCode !== '')) {
                                        for (var section of document.querySelectorAll('section')) {
                                            var totalFound = [];
                                            for (var el of section.querySelectorAll('[lang]:not(html)')) {
                                                if (el.getAttribute('lang') === langCode) {
                                                    el.style.display = 'none';
                                                } else {
                                                    totalFound.push(el);
                                                };
                                            };
                                            for (var el of section.querySelectorAll('a:not([tabindex])')) {
                                                if (!languages.map(lang => lang.language).some(lang => el.innerText.toLowerCase().includes(lang.toLowerCase()))) continue;
                                                if (!el.innerText.toLowerCase().includes(langName.toLowerCase())) {
                                                    el.style.display = 'none';
                                                } else {
                                                    totalFound.push(el);
                                                };
                                            };
                                            for (var el of section.querySelectorAll('img[alt]')) {
                                                if (!languages.map(lang => lang.language).some(lang => el.alt.toLowerCase().includes(lang.toLowerCase()))) continue;
                                                if (!el.alt.toLowerCase().includes(langName.toLowerCase())) {
                                                    el.style.display = 'none';
                                                } else {
                                                    totalFound.push(el);
                                                };
                                            };
                                            if (totalFound.length === 0) for (var el of section.querySelectorAll('[lang]:not(html), a:not([tabindex]), img[alt]')) el.style.display = '';
                                        };
                                    };
                                    for (var translateButton of header.querySelectorAll('.translate > a, header > nav:not(.ss-site-header-main-nav-mobile) > a:last-of-type')) {
                                        for (var option of translateButton.parentElement.querySelectorAll('.languageSelector .languageOptions span')) option.classList.toggle('active', (option.getAttribute('data-code') === langCode) || ((option.getAttribute('data-code') === '') && (langCode === 'en')));
                                    };
                                    console.log(`Language changed to ${langName} (${langCode})`);
                                };
                            });
                            htmlObserver.observe(document.documentElement, { attributes: true });
                            function showTranslationOffer() {
                                if ((document.documentElement.hasAttribute('lang') && (document.documentElement.getAttribute('lang') !== 'en')) || localStorage.getItem('firstPageLoad')) return;
                                var translationOffer = document.createElement('div');
                                translationOffer.className = 'translationOffer';
                                var translationOfferTitle = document.createElement('h2');
                                translationOfferTitle.innerText = 'Translate Our Website';
                                translationOffer.appendChild(translationOfferTitle);
                                var translationOfferText = document.createElement('p');
                                translationOfferText.innerText = 'Valley Stream District 30 is committed to providing a website that is accessible to all. Our website is available to be translated into your preferred language.';
                                translationOffer.appendChild(translationOfferText);
                                var translationOfferLanguages = document.createElement('div');
                                translationOfferLanguages.className = 'languages';
                                for (let language of languages.slice(0, 9)) {
                                    var languageButton = document.createElement('button');
                                    languageButton.className = 'btn btn-default';
                                    languageButton.innerHTML = `${language.language}<span aria-hidden="true" class="ss-button-icon"></span>`;
                                    languageButton.addEventListener('click', () => {
                                        document.getElementById('GoogleTranslate').value = language.code;
                                        document.getElementById('GoogleTranslate').dispatchEvent(new Event('change'));
                                        translationOffer.remove();
                                        document.removeEventListener('click', translationOfferCloseEvent);
                                    });
                                    translationOfferLanguages.appendChild(languageButton);
                                };
                                var languageButton = document.createElement('button');
                                languageButton.className = 'btn btn-default';
                                languageButton.innerHTML = 'More Languages<span aria-hidden="true" class="ss-button-icon"></span>';
                                languageButton.addEventListener('click', () => {
                                    translationOffer.remove();
                                    document.removeEventListener('click', translationOfferCloseEvent);
                                    setTimeout(() => {
                                        for (translateButton of document.querySelectorAll('header .translate > a, header > nav:not(.ss-site-header-main-nav-mobile) > a:last-of-type')) {
                                            const style = window.getComputedStyle(translateButton);
                                            if ((style.display !== 'none') && (style.visibility !== 'hidden') && (style.opacity !== '0') && ((translateButton.offsetWidth > 0) || (translateButton.offsetHeight > 0) || (translateButton.getClientRects().length > 0))) translateButton.click();
                                        };
                                    }, 100);
                                });
                                translationOfferLanguages.appendChild(languageButton);
                                translationOffer.appendChild(translationOfferLanguages);
                                var translationOfferClose = document.createElement('i');
                                translationOfferClose.className = 'translationOfferClose fa-regular fa-close';
                                translationOfferClose.addEventListener('click', () => {
                                    translationOffer.remove();
                                    document.removeEventListener('click', translationOfferCloseEvent);
                                });
                                translationOffer.appendChild(translationOfferClose);
                                document.body.prepend(translationOffer);
                                function translationOfferCloseEvent(event) {
                                    if (event.target.closest('.translationOffer')) return;
                                    translationOffer.remove();
                                    document.removeEventListener('click', translationOfferCloseEvent);
                                };
                                document.addEventListener('click', translationOfferCloseEvent);
                                localStorage.setItem('firstPageLoad', 'true');
                            };
                            const launchBannerDismissedAt = localStorage.getItem('launchBannerDismissedAt');
                            if (!launchBannerDismissedAt || (new Date().getTime() - parseInt(launchBannerDismissedAt)) > (24 * 60 * 60 * 1000)) {
                                var launchBanner = document.createElement('div');
                                launchBanner.className = 'launchBanner';

                                var launchBannerImagesContainer = document.createElement('div');
                                launchBannerImagesContainer.className = 'launchBannerImagesContainer';
                                var launchBannerSiteLogo = document.createElement('img');
                                launchBannerSiteLogo.className = 'launchBannerSiteLogo';
                                launchBannerSiteLogo.src = 'https://cdn.valleystream30.com/images/logo-new-dark.png';
                                launchBannerImagesContainer.appendChild(launchBannerSiteLogo);
                                var launchBannerImagesContainerDivider = document.createElement('div');
                                launchBannerImagesContainerDivider.className = 'launchBannerImagesContainerDivider';
                                launchBannerImagesContainer.appendChild(launchBannerImagesContainerDivider);
                                var launchBannerSchoolLogos = document.createElement('div');
                                launchBannerSchoolLogos.className = 'launchBannerSchoolLogos';
                                var clearStreamLogo = document.createElement('img');
                                clearStreamLogo.className = 'clearStream';
                                clearStreamLogo.src = 'https://cdn.valleystream30.com/images/clearstream-new-alt.png';
                                clearStreamLogo.alt = 'Clear Stream Avenue School';
                                launchBannerSchoolLogos.appendChild(clearStreamLogo);
                                var forestLogo = document.createElement('img');
                                forestLogo.className = 'forest';
                                forestLogo.src = 'https://cdn.valleystream30.com/images/forest-new.png';
                                forestLogo.alt = 'Forest Avenue School';
                                launchBannerSchoolLogos.appendChild(forestLogo);
                                var shawLogo = document.createElement('img');
                                shawLogo.className = 'shaw';
                                shawLogo.src = 'https://cdn.valleystream30.com/images/shaw-new.png';
                                shawLogo.alt = 'Shaw Avenue School';
                                launchBannerSchoolLogos.appendChild(shawLogo);
                                launchBannerImagesContainer.appendChild(launchBannerSchoolLogos);
                                launchBanner.appendChild(launchBannerImagesContainer);

                                var launchBannerText = document.createElement('div');
                                launchBannerText.className = 'launchBannerText';
                                var launchBannerTitle = document.createElement('h2');
                                launchBannerTitle.innerText = 'Introducing the new VS30 District Website!';
                                launchBannerText.appendChild(launchBannerTitle);
                                var launchBannerSubtitle = document.createElement('p');
                                launchBannerSubtitle.innerText = 'A simpler, accessible, organized, transparent experience.';
                                launchBannerText.appendChild(launchBannerSubtitle);
                                launchBanner.appendChild(launchBannerText);

                                var launchBannerFeatures = document.createElement('div');
                                launchBannerFeatures.className = 'launchBannerFeatures';
                                var launchBannerFeature1 = document.createElement('div');
                                launchBannerFeature1.className = 'launchBannerFeature';
                                var launchBannerFeaturePill1 = document.createElement('div');
                                launchBannerFeaturePill1.className = 'launchBannerFeaturePill';
                                launchBannerFeaturePill1.innerText = '200+';
                                var launchBannerFeatureText1 = document.createElement('p');
                                launchBannerFeatureText1.innerText = 'Languages supported';
                                launchBannerFeature1.appendChild(launchBannerFeaturePill1);
                                launchBannerFeature1.appendChild(launchBannerFeatureText1);
                                launchBannerFeatures.appendChild(launchBannerFeature1);
                                var launchBannerFeature2 = document.createElement('div');
                                launchBannerFeature2.className = 'launchBannerFeature';
                                var launchBannerFeaturePill2 = document.createElement('div');
                                launchBannerFeaturePill2.className = 'launchBannerFeaturePill';
                                launchBannerFeaturePill2.innerText = '<40';
                                var launchBannerFeatureText2 = document.createElement('p');
                                launchBannerFeatureText2.innerText = 'Total pages';
                                launchBannerFeature2.appendChild(launchBannerFeaturePill2);
                                launchBannerFeature2.appendChild(launchBannerFeatureText2);
                                launchBannerFeatures.appendChild(launchBannerFeature2);
                                launchBanner.appendChild(launchBannerFeatures);

                                var launchBannerButtons = document.createElement('div');
                                launchBannerButtons.className = 'launchBannerButtons';
                                var launchBannerButton1 = document.createElement('a');
                                launchBannerButton1.className = 'launchBannerButton';
                                launchBannerButton1.innerText = 'Family Connections';
                                launchBannerButton1.href = 'https://valleystream30.com/family-connections';
                                var launchBannerButton2 = document.createElement('a');
                                launchBannerButton2.className = 'launchBannerButton';
                                launchBannerButton2.innerText = 'Community Budget Survey';
                                launchBannerButton2.href = 'https://docs.google.com/forms/d/e/1FAIpQLSeLBVVWnRTEG21jDycxffOuIafuk7rSMQPrOvx_FA-bIpNwQQ/viewform?pli=1';
                                launchBannerButtons.appendChild(launchBannerButton1);
                                launchBannerButtons.appendChild(launchBannerButton2);
                                launchBanner.appendChild(launchBannerButtons);

                                var launchBannerConfettiCanvas = document.createElement('canvas');
                                launchBannerConfettiCanvas.id = 'launchBannerConfettiCanvas';
                                launchBanner.appendChild(launchBannerConfettiCanvas);
                                var confettiActive = true;

                                var launchBannerClose = document.createElement('i');
                                launchBannerClose.className = 'launchBannerClose fa-regular fa-close';
                                launchBannerClose.addEventListener('click', () => {
                                    launchBanner.remove();
                                    confettiActive = false;
                                    document.removeEventListener('click', launchBannerCloseEvent);
                                });
                                launchBanner.appendChild(launchBannerClose);
                                document.body.prepend(launchBanner);
                                function launchBannerCloseEvent(event) {
                                    if (event.target.closest('.launchBanner')) return;
                                    launchBanner.remove();
                                    confettiActive = false;
                                    document.removeEventListener('click', launchBannerCloseEvent);
                                    showTranslationOffer();
                                };
                                document.addEventListener('click', launchBannerCloseEvent);

                                const confettiScript = document.createElement('script');
                                confettiScript.src = 'https://cdn.jsdelivr.net/npm/@tsparticles/confetti@4.5.3/tsparticles.confetti.bundle.min.js';
                                document.head.appendChild(confettiScript);

                                var confettiReadyInterval = setInterval(async function () {
                                    if (typeof confetti === 'undefined') return;
                                    clearInterval(confettiReadyInterval);
                                    const launchBannerConfettiCanvas = document.getElementById("launchBannerConfettiCanvas");
                                    launchBannerConfettiCanvas.confetti = launchBannerConfettiCanvas.confetti || await confetti.create(launchBannerConfettiCanvas, {});
                                    const confettiInterval = setInterval(function () {
                                        if (!confettiActive) return clearInterval(confettiInterval);
                                        launchBannerConfettiCanvas.confetti({
                                            particleCount: 8,
                                            angle: 90,
                                            spread: 70,
                                            origin: {
                                                x: Math.random(),
                                                y: 0
                                            },
                                            gravity: 1.2,
                                            ticks: 600,
                                            colors: [
                                                "#760012",
                                                "#66CCFF",
                                                "#142952",
                                                "#F1C233",
                                                "#0A4D7F",
                                                "#3a1978"
                                            ],
                                            shapes: ["circle", "square", "triangle", "star"],
                                            startVelocity: 3,
                                        });
                                    }, 50);
                                }, 500);

                                localStorage.setItem('launchBannerDismissedAt', new Date().getTime().toString());
                            } else {
                                showTranslationOffer();
                            };
                            resolve();
                        }
                    }, 500);
                }));
                pageSections = Array.from(document.querySelectorAll('.pageSection[id], section:not(.ss-hidden-component).ss-has-bg:has(.ss-component-content .ss-one-column .ss-component-column h3):not(:has(.stack_off)), section:not(.ss-hidden-component).ss-has-bg:has(.ss-component-content .ss-one-column .ss-component-column span):not(:has(.stack_off)), section:not(.ss-hidden-component):has(.ss-component-header-title)')).filter(section => section.classList.contains('pageSection') || (section.querySelector('.ss-component-header-title') ? true : (section.querySelector('.ss-component-content .ss-one-column .ss-component-column').children.length === 1))).map(section => {
                    var title = section.querySelector('.ss-component-content .ss-one-column .ss-component-column h3, .ss-component-content .ss-one-column .ss-component-column span, .ss-component-header-title')?.innerText || section.innerText;
                    return {
                        'element': section,
                        'id': section.id,
                        'title': title,
                        'slug': title.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
                    };
                }).filter(section => (section.title.trim() !== '') && !section.title.toLowerCase().includes('customelement'));
                for (var pageSection of pageSections) pageSection.element.classList.add('pageSection');
                if (pageSections.length > 1) {
                    var pageSectionsLink = document.createElement('a');
                    pageSectionsLink.className = 'pageSectionsToggle';
                    pageSectionsLink.setAttribute('role', 'button');
                    pageSectionsLink.setAttribute('tabindex', '0');
                    var pageSectionsIcon = document.createElement('i');
                    pageSectionsIcon.classList = 'fa-solid fa-list';
                    pageSectionsLink.appendChild(pageSectionsIcon);
                    var pageSectionsDiv = document.createElement('div');
                    pageSectionsDiv.className = 'pageSections';
                    pageSectionsDiv.innerHTML = `<b>On This Page</b><ul class="pageSectionsList"></ul>`;
                    for (var pageSection of pageSections) {
                        var pageSectionLi = document.createElement('li');
                        let pageSectionLink = document.createElement('a');
                        pageSectionLink.href = `#${pageSection.slug}`;
                        pageSectionLink.innerText = pageSection.title;
                        pageSectionLi.appendChild(pageSectionLink);
                        pageSectionsDiv.querySelector('.pageSectionsList').appendChild(pageSectionLi);
                        pageSectionLi.addEventListener('click', () => {
                            if (window.location.hash === pageSectionLink.getAttribute('href')) scrollToHash();
                        });
                        if (pageSection.element.classList.contains('ss-has-bg') && !pageSection.element.querySelector('.ss-component-header-title')) pageSection.element.querySelectorAll('.ss-editor-content *:not(.forceStyle) span')[pageSection.element.querySelectorAll('.ss-editor-content *:not(.forceStyle) span').length - 1].outerHTML = `<a href="#${pageSection.slug}">${pageSection.title}</a>`;
                    };
                    pageSectionsLink.appendChild(pageSectionsDiv);
                    var qrCodeLink = document.createElement('a');
                    qrCodeLink.className = 'qrCodeToggle';
                    qrCodeLink.setAttribute('role', 'button');
                    qrCodeLink.setAttribute('tabindex', '0');
                    var qrCodeIcon = document.createElement('i');
                    qrCodeIcon.classList = 'fa-solid fa-qrcode';
                    qrCodeLink.appendChild(qrCodeIcon);
                    var qrCodeDiv = document.createElement('div');
                    qrCodeDiv.className = 'qrCode';
                    qrCodeDiv.innerHTML = '';
                    qrCodeDiv.appendChild(QRCode({
                        msg: document.location,
                        pad: 0,
                    }));
                    qrCodeLink.appendChild(qrCodeDiv);
                    var copyPageLinkLink = document.createElement('a');
                    copyPageLinkLink.className = 'copyPageLinkToggle';
                    copyPageLinkLink.setAttribute('role', 'button');
                    copyPageLinkLink.setAttribute('tabindex', '0');
                    var copyPageLinkIcon = document.createElement('i');
                    copyPageLinkIcon.classList = 'fa-solid fa-link';
                    copyPageLinkLink.appendChild(copyPageLinkIcon);
                    nav.prepend(copyPageLinkLink);
                    nav.prepend(qrCodeLink);
                    nav.prepend(pageSectionsLink);
                    pageSectionsLink.addEventListener('click', (event) => {
                        if (event.target.closest('.pageSectionsList a')) return;
                        pageSectionsDiv.classList.toggle('active');
                        for (var languageSelector of document.querySelectorAll('.languageSelector')) languageSelector.classList.remove('active');
                        qrCodeDiv.classList.remove('active');
                    });
                    pageSectionsLink.addEventListener('keydown', (event) => {
                        if ((event.key === 'Enter') || (event.key === ' ')) {
                            event.preventDefault();
                            pageSectionsDiv.classList.toggle('active');
                        };
                    });
                    qrCodeLink.addEventListener('click', (event) => {
                        if (event.target.closest('.qrCodeList a')) return;
                        qrCodeDiv.innerHTML = '';
                        qrCodeDiv.appendChild(QRCode({
                            msg: document.location,
                            pad: 0,
                        }));
                        qrCodeDiv.classList.toggle('active');
                        for (var languageSelector of document.querySelectorAll('.languageSelector')) languageSelector.classList.remove('active');
                        pageSectionsDiv.classList.remove('active');
                    });
                    qrCodeLink.addEventListener('keydown', (event) => {
                        if ((event.key === 'Enter') || (event.key === ' ')) {
                            event.preventDefault();
                            qrCodeDiv.innerHTML = '';
                            qrCodeDiv.appendChild(QRCode({
                                msg: document.location,
                                pad: 0,
                            }));
                            qrCodeDiv.classList.toggle('active');
                        };
                    });
                    copyPageLinkLink.addEventListener('click', async (event) => {
                        if (event.target.closest('.qrCodeList a')) return;
                        await navigator.clipboard.writeText(document.location);
                        alert(`Copied section link to clipboard: ${document.location}`);
                        for (var languageSelector of document.querySelectorAll('.languageSelector')) languageSelector.classList.remove('active');
                        pageSectionsDiv.classList.remove('active');
                    });
                    copyPageLinkLink.addEventListener('keydown', async (event) => {
                        if ((event.key === 'Enter') || (event.key === ' ')) {
                            event.preventDefault();
                            await navigator.clipboard.writeText(document.location);
                            alert(`Copied section link to clipboard: ${document.location}`);
                        };
                    });
                    document.addEventListener('click', (event) => {
                        if (!event.target.closest('.pageSections') && !event.target.closest('.pageSectionsToggle')) pageSectionsDiv.classList.remove('active');
                        if (!event.target.closest('.qrCode') && !event.target.closest('.qrCodeToggle')) qrCodeDiv.classList.remove('active');
                    });
                    qrCodeDiv.addEventListener('click', async () => {
                        var svg = qrCodeDiv.querySelector('svg');
                        if (svg) {
                            var dim = svgDimensions(svg);
                            var targetW = parseFloat('100') || dim.w;
                            var targetH = Math.round(targetW * dim.h / dim.w);
                            if (targetW < 1 || targetH < 1 || targetW > 12000 || targetH > 12000) return;
                            var blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
                            var url = URL.createObjectURL(blob);
                            await navigator.clipboard.writeText(svg.outerHTML);
                            window.open(url, '_blank');
                            alert('Copied section QR code to clipboard.');
                        };
                    });
                };
                var replaceCustomElementsRunning = false;
                var replaceCustomElementsQueued = false;
                replaceCustomElements = async () => {
                    if (replaceCustomElementsRunning) {
                        replaceCustomElementsQueued = true;
                        return;
                    };
                    replaceCustomElementsRunning = true;
                    try {
                        for (var section of document.querySelectorAll('section:has(.ss-component-header-title)')) {
                            var pageRedBar = section.querySelector('.ss-component-header-title');
                            if (pageRedBar.innerText.includes('customElement.')) {
                                section.classList.add('customElement');
                                for (var part of pageRedBar.innerText.split('customElement.')[1].split('.')) section.classList.add(part);
                                var customElement = pageRedBar.innerText.split('customElement.')[1].split('.')[0];
                                section.setAttribute('customElement', customElement);
                                section.querySelector('.ss-component-header')?.remove();
                            };
                        };
                        var customElementSections = Array.from(document.querySelectorAll('section.customElement[customelement]'));
                        for (var section of customElementSections) {
                            if (section.dataset.customElementReplaced === 'true') continue;
                            section.dataset.customElementReplaced = 'true';
                            switch (section.classList.contains('tabbedElements') ? 'tabbedElements' : section.getAttribute('customelement')) {
                                case 'staff':
                                    for (var wrapper of section.querySelectorAll('.ss-im-icon-wrapper-inner')) {
                                        const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
                                        const emailMatch = wrapper.innerText.match(emailPattern);
                                        const email = emailMatch ? emailMatch[0] : null;
                                        const phonePattern = /(?:\+?\d{1,3}\s*)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}(?:\s*(?:ext\.?|x)\s*\d+)?/i;
                                        const phoneMatch = wrapper.innerText.match(phonePattern);
                                        const phone = phoneMatch ? phoneMatch[0].replaceAll('.', '').replaceAll(' ', '').replaceAll('ext', ',').replaceAll('Ext', ',').replaceAll('(', '').replaceAll(')', '') : null;
                                        if (email) {
                                            const emailLink = document.createElement('a');
                                            emailLink.href = `mailto:${email}`;
                                            emailLink.innerHTML = '<i class="fa-solid fa-envelope"></i>';
                                            emailLink.classList.add('email');
                                            wrapper.appendChild(emailLink);
                                        };
                                        if (phone) {
                                            const phoneLink = document.createElement('a');
                                            phoneLink.href = `tel:${phone.replaceAll(' ', '').replaceAll('-', '').replaceAll('.', '')}`;
                                            phoneLink.innerHTML = '<i class="fa-solid fa-phone"></i>';
                                            phoneLink.classList.add('phone');
                                            wrapper.appendChild(phoneLink);
                                        };
                                        if (wrapper.querySelector('.ss-icon-title') && (loggedInUser.email && email && (loggedInUser.email.toLowerCase() === email.toLowerCase())) || (loggedInUser.full_name && (wrapper.querySelector('.ss-icon-title').innerText.toLowerCase() === loggedInUser.full_name.toLowerCase()))) wrapper.querySelector('.ss-icon-title').innerText += ' (You)';
                                    };
                                    break;
                                case 'spotlight':
                                    var spotlightWrapper = document.createElement('div');
                                    spotlightWrapper.className = 'spotlight-wrapper';
                                    if (window.innerWidth > 1000) {
                                        section.parentElement.insertBefore(spotlightWrapper, section);
                                        spotlightWrapper.appendChild(section);
                                    } else {
                                        document.querySelector('.stack_sort_area').insertBefore(spotlightWrapper, document.querySelector('.stack_sort_area').children[2]);
                                    };
                                    var spotlightSidebar = document.createElement('div');
                                    spotlightSidebar.className = 'spotlight-sidebar';
                                    spotlightWrapper.appendChild(spotlightSidebar);
                                    if (window.innerWidth > 1000) spotlightSidebar.innerHTML = `<div class="spotlight-info"><i class="fa-solid fa-chevron-left"></i><h3>${section.querySelector('.carousel-inner > .item.active .spotlight-slide-title')?.innerText || ''}</h3><p>${section.querySelector('.carousel-inner > .item.active .spotlight-text-cta-container')?.innerText || ''}</p></div>`;
                                    addTask(() => new Promise(resolve => {
                                        var homepageEventsInterval = setInterval(() => {
                                            if (document.querySelectorAll('.customElement.spotlightCalendar .slick-slide:not(.slick-cloned) calendar-event').length) {
                                                clearInterval(homepageEventsInterval);
                                                let eventGroups = [];
                                                for (let event of document.querySelectorAll('.customElement.spotlightCalendar .slick-slide:not(.slick-cloned) calendar-event')) {
                                                    const eventDiv = event.shadowRoot.querySelector('.calendar-event-container');
                                                    const eventDate = eventDiv.querySelector('.event-date-container').textContent.replaceAll('\n', ' ').trim();
                                                    const eventTitleDiv = eventDiv.querySelector('.event-title a');
                                                    const eventLink = eventTitleDiv.getAttribute('href');
                                                    const eventTitle = eventTitleDiv.textContent.trim();
                                                    const eventTime = eventDiv.querySelector('.event-time').textContent.trim();
                                                    if (!eventGroups.find(eventGroup => eventGroup.name === eventDate) || !eventGroups.find(eventGroup => eventGroup.name === eventDate).events.find(event => (event.link === eventLink))) {
                                                        if (!eventGroups.find(eventGroup => eventGroup.name === eventDate)) eventGroups.push({
                                                            name: eventDate,
                                                            events: [],
                                                        });
                                                        eventGroups.find(eventGroup => eventGroup.name === eventDate).events.push({
                                                            link: eventLink,
                                                            title: eventTitle,
                                                            date: eventDate.slice(eventDate.indexOf(' ') + 1),
                                                            time: eventTime
                                                        });
                                                    };
                                                };
                                                if (eventGroups.length) {
                                                    var eventsContainer = document.createElement('div');
                                                    eventsContainer.className = 'events-container';
                                                    var now = new Date();
                                                    var today = now.toLocaleDateString(undefined, { month: 'short', day: '2-digit' });
                                                    var tomorrow = (new Date(now.getTime() + 24 * 60 * 60 * 1000)).toLocaleDateString(undefined, { month: 'short', day: '2-digit' });
                                                    const months = {
                                                        Jan: 'January',
                                                        Feb: 'February',
                                                        Mar: 'March',
                                                        Apr: 'April',
                                                        May: 'May',
                                                        Jun: 'June',
                                                        Jul: 'July',
                                                        Aug: 'August',
                                                        Sep: 'September',
                                                        Oct: 'October',
                                                        Nov: 'November',
                                                        Dec: 'December',
                                                    };
                                                    if (window.innerWidth <= 1000) eventGroups = eventGroups.slice(0, 1);
                                                    for (var eventGroupN in eventGroups) {
                                                        var eventGroup = eventGroups[eventGroupN];
                                                        var eventsTitle = Number(eventGroupN) ? document.createElement('p') : document.createElement('h2');
                                                        if (eventGroup.name.endsWith(today)) {
                                                            eventsTitle.innerText = `Today's Events`;
                                                            eventsContainer.append(eventsTitle);
                                                        } else if (eventGroup.name.endsWith(tomorrow)) {
                                                            eventsTitle.innerText = 'Tomorrow';
                                                            eventsContainer.append(eventsTitle);
                                                        } else {
                                                            var [day, mon, date] = eventGroup.name.split(' ').filter(a => a);
                                                            eventsTitle.innerText = `${day.charAt(0).toUpperCase() + day.slice(1).toLowerCase()}, ${months[mon]} ${parseInt(date, 10) + (["th", "st", "nd", "rd"][((["th", "st", "nd", "rd"] % 100) - 20) % 10] || ["th", "st", "nd", "rd"][(parseInt(date, 10) % 100)] || ["th", "st", "nd", "rd"][0])}`;
                                                            eventsContainer.append(eventsTitle);
                                                        };
                                                        for (var event of eventGroup.events) {
                                                            var eventLink = document.createElement('a');
                                                            eventLink.href = event.link;
                                                            eventLink.classList.add('event');
                                                            eventLink.innerHTML = `<div class="event-date">${event.date.trim().replaceAll('\n', ' ').trim().replace(' ', '<br>')}</div><div class="event-info"><b>${event.title}</b><p>${event.time}</p></div>`;
                                                            eventsContainer.appendChild(eventLink);
                                                        };
                                                    };
                                                    spotlightSidebar.prepend(eventsContainer);
                                                };
                                                document.querySelector('.customElement.spotlightCalendar')?.remove();
                                                resolve();
                                            };
                                        }, 500);
                                    }));
                                    if (window.innerWidth <= 1000) break;
                                    const carouselObserver = new MutationObserver(mutations => {
                                        for (var mutation of mutations) {
                                            if (mutation.attributeName !== 'class') continue;
                                            if (mutation.target.classList.contains('item') && mutation.target.classList.contains('active') && !mutation.target.classList.contains('left')) {
                                                document.querySelector('.spotlight-sidebar .spotlight-info h3').innerText = (mutation.target.querySelector('.spotlight-slide-title')?.innerText || '').replaceAll('\n', '');
                                                document.querySelector('.spotlight-sidebar .spotlight-info p').innerText = (mutation.target.querySelector('.spotlight-text-cta-container')?.innerText || '').replaceAll('\n', '');
                                            };
                                        };
                                    });
                                    for (var item of section.querySelectorAll('.carousel-inner > .item')) carouselObserver.observe(item, { attributeFilter: ['class'] });
                                    document.addEventListener('keydown', e => {
                                        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
                                        switch (e.key) {
                                            case 'ArrowLeft':
                                                section.querySelector('.carousel-nav-option-prev').click();
                                                break;
                                            case 'ArrowRight':
                                                section.querySelector('.carousel-nav-option-next').click();
                                                break;
                                        };
                                    });
                                    break;
                                case 'about':
                                    // section.querySelector('.ss-column-one').innerHTML += '<p>&nbsp;</p>';
                                    // var sectionsOnPageDiv = document.createElement('div');
                                    // sectionsOnPageDiv.className = 'sectionsOnPage';
                                    // sectionsOnPageDiv.innerHTML = `<b>On This Page</b><ul class="sectionsOnPageList"></ul>`;
                                    // section.querySelector('.ss-column-one').append(sectionsOnPageDiv);
                                    // for (var sectionInfo of pageSections.slice(1)) sectionsOnPageDiv.querySelector('ul').innerHTML += `<li><a href="#${sectionInfo.id}">${sectionInfo.title}</a></li>`;
                                    for (var ul of section.querySelectorAll('.ss-column-one div > ul')) {
                                        var lis = ul.querySelectorAll('li');
                                        var removeLi = Array.from(lis).find(li => li.innerText.toLowerCase().includes('page sections here'));
                                        if (!removeLi) continue;
                                        for (var sectionInfo of pageSections.slice(1).reverse()) {
                                            let newLi = document.createElement('li');
                                            newLi.innerHTML = `<a href="#${sectionInfo.slug}">${sectionInfo.title}</a>`;
                                            removeLi.parentNode.insertBefore(newLi, removeLi.nextSibling);
                                            newLi.addEventListener('click', () => {
                                                if (window.location.hash === newLi.querySelector('a').getAttribute('href')) scrollToHash();
                                            });
                                        };
                                        removeLi.remove();
                                    };
                                    section.querySelectorAll('img, video').forEach(aboutImage => {
                                        if (aboutImage && (window.innerWidth > 1000) && (aboutImage.style.maxWidth === 'min(750px, 100%)') && (aboutImage.style.borderRadius === '10px')) {
                                            aboutImage.classList.add('aboutImage');
                                            // aboutImage.style.transition = 'width .25s';
                                            // var settingAboutImageSize = false;
                                            // function setAboutImageSize() {
                                            //     if (settingAboutImageSize) return;
                                            //     settingAboutImageSize = true;
                                            //     requestAnimationFrame(() => {
                                            //         const rect = aboutImage.getBoundingClientRect();
                                            //         const parentWidth = aboutImage.parentElement.getBoundingClientRect().width;
                                            //         const newWidth = Math.max(Math.max(0, Math.min(rect.bottom, window.innerHeight || document.documentElement.clientHeight) - Math.max(rect.top, 0)) / rect.height * Math.min(750, parentWidth), Math.min(300, parentWidth)) + 'px';
                                            //         aboutImage.style.width = newWidth;
                                            //         settingAboutImageSize = false;
                                            //     });
                                            // };
                                            // document.addEventListener('scroll', setAboutImageSize);
                                            // setAboutImageSize();
                                        };
                                    });
                                    for (let columnOne of section.querySelectorAll('.ss-column-one > div:not(.force)')) columnOne.style.padding = '';
                                    break;
                                case 'links':
                                    if (section.querySelector('.ss-editor-content').innerText.toLowerCase().includes('page sections here')) {
                                        section.querySelector('.ss-editor-content').innerHTML = section.querySelector('.ss-editor-content').innerHTML.replace(/page sections here/i, '');
                                        if (section.querySelector('.ss-editor-content').innerText.trim() === '') section.querySelector('.ss-editor-content').remove();
                                        for (var container of section.querySelectorAll('.stack-link-container:has(a)')) {
                                            let link = container.querySelector('a');
                                            if (pageSections.find(pageSection => pageSection.title.toLowerCase() === link.innerText.toLowerCase())) link.href = `#${pageSections.find(pageSection => pageSection.title.toLowerCase() === link.innerText.toLowerCase()).slug}`;
                                            link.addEventListener('click', () => {
                                                if (window.location.hash === link.getAttribute('href')) scrollToHash();
                                            });
                                            container.addEventListener('click', () => {
                                                if (window.location.hash === link.getAttribute('href')) scrollToHash();
                                                window.location.href = link.href;
                                            });
                                        };
                                    } else {
                                        var firstOriginTitle = null;
                                        var linksWithSubLinks = {};
                                        for (var container of Array.from(section.querySelectorAll('.stack-link-container:has(a)')).filter(link => link.innerText.includes('->'))) {
                                            const originTitle = container.innerText.split('->')[0].trim();
                                            if (firstOriginTitle === null) firstOriginTitle = originTitle;
                                            if (linksWithSubLinks[originTitle]) {
                                                container.querySelector('a').innerText = container.innerText.split('->')[1].trim();
                                                linksWithSubLinks[originTitle].subLinks.push(container);
                                            } else {
                                                linksWithSubLinks[originTitle] = {
                                                    title: container.innerText.split('->')[1].trim(),
                                                    element: container,
                                                    subLinks: [],
                                                };
                                                container.querySelector('a').innerText = originTitle;
                                            };
                                        };
                                        if (section.classList.contains('jobsFeed')) {
                                            const recruitFrontJobs = await fetch('https://api.schoolfront.com/JSON/jobfeed?type=external&dist=C4BD3E6A-2214-44B1-B242-0565197F6DB0').then(res => res.json());
                                            for (var job of recruitFrontJobs) {
                                                var newMainNode = linksWithSubLinks[firstOriginTitle].element.cloneNode(true);
                                                newMainNode.querySelector('a').href = job.JobPostingURL;
                                                newMainNode.querySelector('a').innerText = job.JobTitle;
                                                linksWithSubLinks[firstOriginTitle].subLinks.push(newMainNode);
                                            };
                                        };
                                        for (let linksWithSubLink of Object.keys(linksWithSubLinks)) {
                                            const linksWithSubLinkItem = linksWithSubLinks[linksWithSubLink];
                                            if (linksWithSubLinkItem.subLinks.length < 1) continue;
                                            linksWithSubLinkItem.element.classList.add('hasSubLinks');
                                            linksWithSubLinkItem.element.querySelector('a').addEventListener('click', (event) => {
                                                event.preventDefault();
                                                if (linksWithSubLinkItem.element.querySelector('.subLinksPopup')) {
                                                    linksWithSubLinkItem.element.querySelector('.subLinksPopup').remove();
                                                    return;
                                                };
                                                const subLinksPopup = document.createElement('div');
                                                subLinksPopup.classList = 'subLinksPopup';
                                                var newMainNode = linksWithSubLinkItem.element.cloneNode(true);
                                                newMainNode.querySelector('a').innerText = linksWithSubLinkItem.title;
                                                subLinksPopup.appendChild(newMainNode);
                                                for (var subLink of linksWithSubLinkItem.subLinks) subLinksPopup.appendChild(subLink);
                                                linksWithSubLinkItem.element.appendChild(subLinksPopup);
                                            });
                                            for (var subLink of linksWithSubLinkItem.subLinks) subLink.remove();
                                        };
                                        document.addEventListener('click', (event) => {
                                            if (!event.target.closest('.subLinksPopup') && !event.target.closest('.hasSubLinks')) {
                                                for (var subLinksPopup of document.querySelectorAll('.subLinksPopup')) subLinksPopup.remove();
                                            };
                                        });
                                    };
                                    break;
                                case 'tabbedElements': {
                                    const tabs = Array.from(section.querySelectorAll('.ss-tab')).filter(tab => tab.closest('section.customElement.tabbedElements') === section);
                                    const allTabsTargetElements = [];
                                    const getTabTargetElements = tab => {
                                        try {
                                            return document.querySelectorAll(('.' + document.getElementById(tab.getAttribute('aria-controls')).innerText.trim()).replaceAll('..', '.'));
                                        } catch (e) {
                                            console.error(e);
                                            return [];
                                        };
                                    };
                                    const deactivateElement = (element, visited = new Set()) => {
                                        if (visited.has(element)) return;
                                        visited.add(element);
                                        if (element.classList.contains('customElement')) {
                                            element.classList.remove('active');
                                            for (var descendant of element.querySelectorAll('.customElement.active')) descendant.classList.remove('active');
                                        } else {
                                            element.style.display = 'none';
                                        };
                                        if (element.classList.contains('tabbedElements')) {
                                            const nestedTabs = Array.from(element.querySelectorAll('.ss-tab')).filter(tab => tab.closest('section.customElement.tabbedElements') === element);
                                            for (var nestedTab of nestedTabs) for (var nestedTarget of getTabTargetElements(nestedTab)) deactivateElement(nestedTarget, visited);
                                        };
                                    };
                                    for (var tab of tabs) {
                                        var targetElements = [];
                                        targetElements = getTabTargetElements(tab);
                                        // console.log(('.' + document.getElementById(tab.getAttribute('aria-controls')).innerText.trim()).replaceAll('..', '.'), targetElements)
                                        allTabsTargetElements.push(...targetElements);
                                        if (targetElements.length) document.getElementById(tab.getAttribute('aria-controls')).style.display = 'none';
                                        for (var targetElement of targetElements) {
                                            if (targetElement.classList.contains('customElement')) {
                                                if (!targetElement.classList.contains('ss-has-bg')) targetElement.classList.remove('break-out');
                                            } else {
                                                targetElement.style.display = 'none';
                                            };
                                        };
                                        tab.addEventListener('click', (event) => {
                                            for (var el of allTabsTargetElements) deactivateElement(el);
                                            var targetElements = getTabTargetElements(event.currentTarget);
                                            // console.log('to', targetElements)
                                            for (var targetElement of targetElements) {
                                                if (targetElement.classList.contains('customElement')) {
                                                    targetElement.classList.add('active');
                                                } else {
                                                    targetElement.style.display = '';
                                                };
                                            };
                                        });
                                        tab.addEventListener('keydown', (event) => {
                                            if (event.key === 'Enter' || event.key === ' ') {
                                                event.preventDefault();
                                                event.currentTarget.click();
                                            };
                                        });
                                    };
                                    if (tabs.length) {
                                        const tabbedParents = [];
                                        for (let parent = section.parentElement; parent; parent = parent.parentElement) {
                                            if (parent.matches('section.customElement.tabbedElement')) tabbedParents.push(parent);
                                        };
                                        const hasInactiveParent = () => (section.classList.contains('tabbedElement') && !section.classList.contains('active')) || tabbedParents.some(parent => !parent.classList.contains('active'));
                                        const tabbedElementsObserver = new MutationObserver(() => {
                                            if (hasInactiveParent() || !section.classList.contains('active') || allTabsTargetElements.some(element => element.classList.contains('active'))) return;
                                            tabs[0].click();
                                        });
                                        if (!hasInactiveParent()) tabs[0].click();
                                        if (section.classList.contains('tabbedElement') || tabbedParents.length) {
                                            tabbedElementsObserver.observe(section, { attributes: true, attributeFilter: ['class'] });
                                            for (var parent of tabbedParents) tabbedElementsObserver.observe(parent, { attributes: true, attributeFilter: ['class'] });
                                        } else {
                                            tabbedElementsObserver.disconnect();
                                        };
                                    };
                                    break;
                                };
                            };
                            await nextFrame();
                        };
                    } catch (err) {
                        console.error(err);
                    } finally {
                        replaceCustomElementsRunning = false;
                        if (replaceCustomElementsQueued) {
                            replaceCustomElementsQueued = false;
                            replaceCustomElements();
                        };
                    };
                };
                await replaceCustomElements();
                if (window.innerWidth <= 560) document.addEventListener('scroll', () => {
                    document.querySelector('header .ss-site-header-main-links-container > a.forest').style.marginLeft = `-${Math.min(window.scrollY, 50)}px`;
                    document.querySelector('header .ss-site-header-main-links-container > a.shaw').style.marginTop = `-${Math.min(window.scrollY, 45)}px`;
                });
                var feedbackLink = document.querySelector('footer .school-footer-col:last-of-type nav:last-of-type ul:last-of-type li:last-of-type');
                if (feedbackLink) {
                    feedbackLink.parentElement.appendChild(feedbackLink.cloneNode(true));
                    var signInLink = document.querySelector('footer .school-footer-col:last-of-type nav:last-of-type ul:last-of-type li:last-of-type');
                    try {
                        if (document.querySelector('.adminBar')) {
                            signInLink.querySelector('a').innerText = 'Log Out';
                            signInLink.querySelector('a').href = `${location.origin}/?logout=true`;
                        } else {
                            signInLink?.remove();
                        };
                    } catch {
                        signInLink?.remove();
                    };
                    feedbackLink.querySelector('a').innerText = 'Site Feedback';
                    feedbackLink.querySelector('a').href = '#';
                    feedbackLink.addEventListener('click', () => {
                        if (feedback) {
                            setTimeout(() => {
                                feedback.classList.add('active');
                            }, 100);
                            return;
                        };
                        feedback = document.createElement('div');
                        feedback.classList = 'feedback';
                        feedback.innerHTML = `<form>
                            <h3>VS30 Website Feedback</h3>
                            <textarea placeholder="Enter your feedback here..." maxlength="1000"></textarea>
                            <button type="button" class="btn btn-default">Submit Feedback<span aria-hidden="true" class="ss-button-icon"></span></button>
                        </form>`;
                        document.body.appendChild(feedback);
                        setTimeout(() => {
                            feedback.classList.add('active');
                        }, 100);
                        feedback.querySelector('button')?.addEventListener('click', async () => {
                            if (!feedback.querySelector('textarea')) return;
                            if (!feedback.querySelector('textarea').value) {
                                if (feedback.querySelector('h3')) feedback.querySelector('h3').innerText = 'Feedback required to submit feedback.';
                                feedback.querySelector('textarea')?.remove();
                                if (feedback.querySelector('button')) feedback.querySelector('button').innerHTML = 'Close<span aria-hidden="true" class="ss-button-icon"></span>';
                                feedback.querySelector('button')?.addEventListener('click', (event) => {
                                    event.preventDefault();
                                    feedback.remove();
                                    feedback = null;
                                });
                                return;
                            };
                            const fields = {
                                "entry.1335226607": encodeURIComponent(JSON.stringify(localStorage)).slice(-5000),
                                "entry.1001555343": feedback.querySelector('textarea').value,
                            };
                            const params = new URLSearchParams(fields).toString();
                            const url = "https://docs.google.com/forms/d/e/1FAIpQLSdT88jTAw3TYCukYAtNNqTOLHE5AH1Hlc-Z5QxXbVbTLfOB9g/formResponse?";
                            const feedbackResult = await fetch(url + params, {
                                method: "POST",
                                mode: "no-cors",
                                headers: {
                                    "Content-Type": "application/x-www-form-urlencoded",
                                },
                            });
                            if (feedback.querySelector('h3')) feedback.querySelector('h3').innerText = 'Successfully submitted feedback.';
                            feedback.querySelector('textarea')?.remove();
                            if (feedback.querySelector('button')) feedback.querySelector('button').innerHTML = 'Close<span aria-hidden="true" class="ss-button-icon"></span>';
                            feedback.querySelector('button')?.addEventListener('click', (event) => {
                                event.preventDefault();
                                feedback.remove();
                                feedback = null;
                            });
                        });
                    });
                    document.addEventListener('click', (e) => {
                        if (feedback && feedback.querySelector('form') && !feedback.querySelector('form').contains(e.target)) feedback.classList.remove('active');
                    });
                };
                var adminBarInner = document.querySelector('.adminBar') && document.querySelector('.adminBar').lastElementChild;
                if (loggedInUser.full_name) adminBarInner?.setAttribute('logged-in-as', loggedInUser.full_name);
                if (adminBarInner) {
                    adminBarInner.innerHTML += `<a aria-label="Disable Mods" title="Disable Mods" href="${window.location.pathname}?disable=true" class="admin-btn1 col-sm-3">
                        <em class="fa-light fa-fw fa-ban logout_loggedin_icon psq_bar_icon_xl hidden-lg hidden-md hidden-sm visible-xs-12"></em>
                        <em class="fa-light fa-fw fa-ban logout_loggedin_icon visible-lg-12 visible-md-12 visible-sm-12 hidden-xs"></em>
                        <span class="hidden-xs">Disable Mods</span>
                    </a>`;
                    if (params.has('dev')) adminBarInner.innerHTML += `<a aria-label="Mods Code" title="Mods Code" href="https://github.com/valleystream30/www" target="_blank" class="admin-btn1 col-sm-3">
                        <em class="fa-light fa-fw fa-code logout_loggedin_icon psq_bar_icon_xl hidden-lg hidden-md hidden-sm visible-xs-12"></em>
                        <em class="fa-light fa-fw fa-code logout_loggedin_icon visible-lg-12 visible-md-12 visible-sm-12 hidden-xs"></em>
                        <span class="hidden-xs">Mods Code</span>
                    </a>`;
                    // adminBarInner.innerHTML += `<a aria-label="Video Guides" title="Video Guides" href="https://www.youtube.com/playlist?list=PLK39vGlOochw" target="_blank" class="admin-btn1 col-sm-3">
                    //     <em class="fa-brands fa-fw fa-youtube logout_loggedin_icon psq_bar_icon_xl hidden-lg hidden-md hidden-sm visible-xs-12"></em>
                    //     <em class="fa-brands fa-fw fa-youtube logout_loggedin_icon visible-lg-12 visible-md-12 visible-sm-12 hidden-xs"></em>
                    //     <span class="hidden-xs">Video Guides</span>
                    // </a>`;
                    adminBarInner.innerHTML += `<a aria-label="Reload Page" title="Reload Page" href="${window.location.pathname}" class="admin-btn1 col-sm-3">
                        <em class="fa-light fa-fw fa-rotate logout_loggedin_icon psq_bar_icon_xl hidden-lg hidden-md hidden-sm visible-xs-12"></em>
                        <em class="fa-light fa-fw fa-rotate logout_loggedin_icon visible-lg-12 visible-md-12 visible-sm-12 hidden-xs"></em>
                        <span class="hidden-xs">Reload Page</span>
                    </a>`;
                };
                for (let link of document.querySelectorAll('a[href]')) {
                    try {
                        var url = new URL(link.getAttribute('href'));
                        if ((url.hostname.split('.')[url.hostname.split('.').length - 1] === window.location.hostname.split('.')[window.location.hostname.split('.').length - 1]) && (url.hostname.split('.')[url.hostname.split('.').length - 2] === window.location.hostname.split('.')[window.location.hostname.split('.').length - 2])) link.setAttribute('href', url.origin + '/' + url.pathname.slice(1).replaceAll('/', '-') + url.search + url.hash);
                    } catch (e) { };
                    if (link.getAttribute('href') === '') {
                        var newLink = document.createElement('div');
                        newLink.className = link.className;
                        newLink.innerHTML = link.innerHTML;
                        link.replaceWith(newLink);
                    } else if ((link.getAttribute('href') === '#') || (link.getAttribute('href') === window.location.href)) {
                        link.addEventListener('click', (event) => {
                            if (link.getAttribute('href') !== '#') return;
                            if (link.getAttribute('href') !== window.location.href) return;
                            event.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        });
                    } else if (link.getAttribute('href').startsWith('#')) link.addEventListener('click', () => {
                        if (window.location.hash === link.getAttribute('href')) scrollToHash();
                    });
                };
                // document.querySelector('header img').src = host.includes('https') ? (host + 'images/logo-new.png') : 'https://faisaln.com/share/1780427119.png'; // remove after approval, requires https
                async function sequentialRun(taskFactories) {
                    const runWithTimeout = (taskFn, t) => Promise.race([
                        (async () => {
                            try {
                                return await taskFn();
                            } catch (e) {
                                console.error(e);
                                return null;
                            };
                        })(),
                        new Promise(resolve => setTimeout(() => resolve(null), t))
                    ]);
                    try {
                        for (const factory of taskFactories) {
                            const taskFn = (typeof factory === 'function') ? factory : () => factory;
                            await runWithTimeout(taskFn, 2000);
                        };
                    } catch (e) {
                        console.error(e);
                    };
                };
                document.querySelectorAll('i:not(:empty)').forEach(icon => {
                    if (icon.innerHTML === '&nbsp;') icon.innerHTML = '';
                });
                var accessibilityIconInterval = setInterval(() => {
                    if (!document.querySelector('#userwayAccessibilityIcon')) return;
                    clearInterval(accessibilityIconInterval);
                    document.querySelector('#userwayAccessibilityIcon').style.background = 'var(--blue)';
                }, 500);
                try {
                    await sequentialRun(tasks, 2000, 5000);
                } catch (err) {
                    console.error(err);
                };
                if (window.innerWidth <= 800) for (const iframe of [...[...document.querySelectorAll('iframe')].filter(iframe => iframe.src.endsWith('.pdf')), ...[...document.querySelectorAll('.pdf-container:has(.ss-pdf-fallback-link)')].filter(iframe => iframe.querySelector('.pdf-container .ss-pdf-fallback-link').getAttribute('href').endsWith('.pdf'))]) {
                    const iframeURL = iframe.src || iframe.querySelector('.pdf-container .ss-pdf-fallback-link')?.getAttribute('href');
                    const iframeText = iframe.querySelector('.pdf-container .ss-pdf-fallback-link')?.innerText || 'Open PDF in a new tab';
                    const iframeParentElement = iframe.parentElement;
                    iframe.outerHTML = `<a class="btn btn-default pdfReplacement" href="${iframeURL}" target="_blank">${iframeText}<span aria-hidden="true" class="ss-button-icon"></span></a>`;
                    if (iframeParentElement.childElementCount === 1) {
                        iframeParentElement.style.textAlign = 'center';
                    } else {
                        [...iframeParentElement.children].find(item => item.classList.contains('pdfReplacement')).style.width = '100%';
                    };
                };
            } catch (err) {
                console.error(err);
            };
            setTimeout(() => {
                document.documentElement.classList.add('ready');
            }, 5000);
            await afterReady();
            await specificPages();
            document.documentElement.classList.add('ready');
            setTimeout(() => {
                const adminBar = document.querySelector('.adminBar');
                if (adminBar) {
                    adminBar.classList.add('visible');
                    setTimeout(() => {
                        adminBar.classList.remove('visible');
                    }, 2500);
                };
            }, 1750);
            for (let objectContainer of document.querySelectorAll('.pdf-container.pdf-display-embed')) {
                let objectInterval = setInterval(() => {
                    let object = objectContainer.querySelector('object');
                    if (object) {
                        object.setAttribute('src', object.getAttribute('data'));
                        object.outerHTML = object.outerHTML.replace('object', 'iframe');
                        clearInterval(objectInterval);
                    };
                }, 2000);
            };
            if (window.innerWidth <= 1000) {
                for (let image of document.querySelectorAll('.customElement.about img')) {
                    image.style.cursor = 'pointer';
                    image.addEventListener('click', () => {
                        window.open(image.src);
                    });
                };
            } else {
                if (document.querySelector('.customElement.about img')) {
                    var hoverImageWindow = document.createElement('img');
                    hoverImageWindow.classList = 'hoverImageWindow';
                    hoverImageWindow.style = 'position: fixed; bottom: 1vw; left: 1vw; width: auto; z-index: 10; opacity: 0; border-radius: 10px; pointer-events: none; transition: 0.25s; max-height: 60vh; max-width: 50vw; height: min(100%, 350px);';
                    document.body.appendChild(hoverImageWindow);
                };
                for (let image of document.querySelectorAll('.customElement.about img:not(.noZoom)')) {
                    image.style.cursor = 'pointer';
                    image.addEventListener('click', () => {
                        var hoverImageWindow = document.querySelector('.hoverImageWindow');
                        if (hoverImageWindow.style.opacity == 1) {
                            window.open(image.src);
                        } else {
                            hoverImageWindow.style.opacity = 1;
                            hoverImageWindow.src = image.src;
                        };
                    });
                    image.addEventListener('mouseleave', () => {
                        document.querySelector('.hoverImageWindow').style.opacity = 0;
                    });
                };
            };
            const announcementTabsStyle = document.createElement('style');
            announcementTabsStyle.innerHTML = `#page-content-wrapper #${[...document.querySelectorAll('[data-comp="announcements"] .ls-nav a')].map(tab => tab.id).filter(id => id).join(', #page-content-wrapper #')} { border-radius: 10px 10px 0 0 !important; }`;
            document.head.appendChild(announcementTabsStyle);
            document.querySelectorAll('[style]').forEach(el => {
                if (!el.style.fontSize || !parseFloat(el.style.fontSize)) return;
                const currentSize = parseFloat(el.style.fontSize);
                const newSize = Math.max(14, currentSize - 4);
                el.style.fontSize = `${newSize}px`;
            });
        });

        async function afterReady() {
            while (nav.clientHeight > 75) await nextFrame();
            console.log(`Proceeding in ${(new Date().getTime() - startTime) / 1000} seconds`);
            try {
                header.style.paddingBottom = `min(${nav.clientHeight - 1}px, 59px)`;
                document.documentElement.style.scrollPadding = `${nav.clientHeight}px`;
                let navMaxTop = header.clientHeight - nav.clientHeight;
                await delay(100);
                navMaxTop = header.clientHeight - nav.clientHeight;
                const onScroll = () => {
                    if (window.scrollY >= navMaxTop) {
                        nav.classList.add('scrolled');
                    } else {
                        nav.classList.remove('scrolled');
                    };
                };
                window.addEventListener('scroll', onScroll);
                onScroll();
                if (window.innerWidth > 1000) {
                    const hero = header.querySelector('.ss-site-header-hero-container');
                    const links = header.querySelector('.ss-site-header-main-links-container:has(.search)');
                    if (hero && links) hero.style.minWidth = `${links.clientWidth}px`;
                };
                if (location.href.includes('index.php?pageID=') && !location.href.includes('&adminArea')) window.history.replaceState({}, '', location.href.replace('index.php?pageID=', ''));
            } catch (e) {
                console.error(e);
            };
            const finishTime = Date.now();
            console.log(`Page loaded in ${(finishTime - startTime) / 1000} seconds`);
            scrollToHash();
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    const matched = pageSections.find(section => section.element === entry.target);
                    if (!matched) return;
                    if (entry.isIntersecting) {
                        intersecting.add(matched);
                    } else {
                        intersecting.delete(matched);
                    };
                });
                if (intersecting.size === 0) {
                    clearTimeout(currentSectionTimer);
                    currentSectionTimer = null;
                    return;
                };
                clearTimeout(currentSectionTimer);
                currentSectionTimer = setTimeout(() => {
                    var topmost = [...intersecting].reduce((best, { element }) => {
                        const rect = element.getBoundingClientRect();
                        return !best || (rect.top < best.top) ? { element, top: rect.top } : best;
                    }, null).element;
                    if (topmost) topmost = pageSections.find(section => (section.element === topmost.element) || (section.element === topmost));
                    if (topmost && (topmost.slug !== currentSlug)) {
                        currentSlug = topmost.slug;
                        window.history.replaceState({}, '', `#${(topmost !== pageSections[0]) ? currentSlug : ''}`);
                        if (document.querySelector('.qrCode')) {
                            document.querySelector('.qrCode').innerHTML = '';
                            document.querySelector('.qrCode').appendChild(QRCode({
                                msg: document.location,
                                pad: 0,
                            }));
                        };
                    };
                    currentSectionTimer = null;
                }, 2000);
            }, {
                root: null,
                rootMargin: `0px 0px ${window.innerHeight / 5}px`,
                threshold: 0
            });
            pageSections.forEach(section => observer.observe(section.element));
            const customElementsObserver = new MutationObserver(() => {
                replaceCustomElements();
            });
            customElementsObserver.observe(document.body, { childList: true, subtree: true });
            setTimeout(async () => {
                await replaceCustomElements();
                const remainingTitles = Array.from(document.querySelectorAll('section:has(.ss-component-header-title)'))
                    .map(section => section.querySelector('.ss-component-header-title'))
                    .filter(title => title && title.innerText.includes('customElement.'));
                if (remainingTitles.length) {
                    console.warn(`Custom elements remain and will continue replacing: ${remainingTitles.map(title => title.innerText).join(', ')}`);
                    setTimeout(() => replaceCustomElements(), 500);
                };
            }, 10000);
            main = document.querySelector('main');
            footer = document.querySelector('footer');
            if (main && footer && footer.clientHeight && (footer.clientHeight > 300)) main.style.marginBottom = `${(window.innerWidth > 1000) ? (footer.clientHeight + 6) : 0}px`;
            const lastBreadcrumb = document.querySelector('.breadcrumb li:last-child');
            const secondToLastBreadcrumb = document.querySelector('.breadcrumb li:nth-last-child(2)');
            if ((lastBreadcrumb && secondToLastBreadcrumb) && (lastBreadcrumb.innerText.replaceAll('List', '').trim() === secondToLastBreadcrumb.innerText.replaceAll('List', '').trim())) secondToLastBreadcrumb.remove();
            if (document.querySelector('.alert-badge i')) document.querySelector('.alert-badge i').className = "fa-solid fa-bell";
            document.querySelector('.alert-badge')?.addEventListener('click', () => {
                changeIconInterval = setInterval(() => {
                    if (document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))')) {
                        document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))').innerHTML = `<svg class="new" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z"/></svg>`;
                        if (document.querySelector('.ss-alert-modal-cta-button') && (document.querySelector('.ss-alert-modal-cta-button').href === window.location.href)) document.querySelector('.ss-alert-modal-cta-button').remove();
                        setTimeout(() => {
                            document.querySelector('.alert-badge').classList.add('active');
                        }, 100);
                    };
                    if (!document.querySelector('.ss-alert-modal-svg-container')) clearInterval(changeIconInterval);
                }, 500);
            });
            if (document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))')) {
                document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))').innerHTML = `<svg class="new" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z"/></svg>`;
                if (document.querySelector('.ss-alert-modal-cta-button') && (document.querySelector('.ss-alert-modal-cta-button').href === window.location.href)) document.querySelector('.ss-alert-modal-cta-button').remove();
                setTimeout(() => {
                    document.querySelector('.alert-badge').classList.add('active');
                }, 100);
            };
            for (let hiddenSection of document.querySelectorAll('.ss-hidden-component')) hiddenSection.remove();
            document.querySelectorAll('section[id]').forEach(section => {
                const copySectionLinkButton = document.createElement('div');
                copySectionLinkButton.classList = 'copySectionLink';
                copySectionLinkButton.innerHTML = '<i class="fa-solid fa-link"></i>';
                section.appendChild(copySectionLinkButton);
                copySectionLinkButton.addEventListener('click', () => {
                    const sectionLink = `${window.location.origin}${window.location.pathname}#${pageSections.find(pageSection => pageSection.id === section.id)?.slug || section.id}`;
                    navigator.clipboard.writeText(sectionLink);
                    alert(`Copied section link to clipboard: ${sectionLink}`);
                });
            });
        };

        async function specificPages() {
            const pageTitle = document.querySelector('title').textContent.toLowerCase().includes(' - ') ? document.querySelector('title').textContent.toLowerCase().split(' - ')[1] : document.querySelector('title').textContent.toLowerCase();
            if (pageTitle.includes('partnership')) {
                document.querySelector('.ss-editor-content p:last-child')?.classList.add('partnerships');
            } else if (pageTitle.includes('schools')) {
                // while (true) {
                //     const imgs = document.querySelectorAll('main .ss-component-column-wrapper.ss-three-column > :has(img) > :first-child a img');
                //     const anchors = document.querySelectorAll('main .ss-component-column-wrapper.ss-three-column > :has(img) > :first-child a[style]');
                //     if (imgs.length === 3 || anchors.length === 3) break;
                //     await delay(100);
                // };
                // const imgElements = Array.from(document.querySelectorAll('main .ss-component-column-wrapper.ss-three-column > :has(img) > :first-child img'));
                // const minHeight = imgElements.map(img => img.clientHeight).sort((a, b) => a - b)[0];
                // for (const a of document.querySelectorAll('main .ss-component-column-wrapper.ss-three-column > :has(img) > :first-child a')) {
                //     a.style.height = `${minHeight}px`;
                //     a.style.width = '100%';
                //     a.style.borderRadius = '10px';
                // };
                const firstSection = document.querySelector('.stack_sort_area')?.children[1];
                const secondSection = document.querySelector('.stack_sort_area')?.children[2];
                if ((window.innerWidth >= 1400) && firstSection && secondSection && firstSection.classList.contains('ss-icon-matrix') && secondSection.querySelector('.ss-three-column')) {
                    var schoolSpotlightContainer = document.createElement('div');
                    schoolSpotlightContainer.className = 'school-spotlight-container';
                    schoolSpotlightContainer.appendChild(firstSection);
                    schoolSpotlightContainer.appendChild(secondSection);
                    document.querySelector('.stack_sort_area').insertBefore(schoolSpotlightContainer, document.querySelector('.stack_sort_area').children[1]);
                };
            } else if ((document.location.pathname === '/') || (document.location.pathname === '/home') || (document.location.pathname === '/110901')) {
                const firstSection = document.querySelector('.stack_sort_area')?.children[0];
                if (!firstSection) return;
                const headerImgs = Array.from(document.querySelectorAll('header img')).filter(img => !img.complete);
                if (headerImgs.length) await Promise.all(headerImgs.map(img => new Promise(resolve => {
                    img.onload = img.onerror = resolve;
                })));
                while (!header.hasAttribute('style')) await nextFrame();
                while (true) {
                    for (const slide of firstSection.querySelectorAll('.spotlight-slide')) {
                        if (window.innerWidth <= 1000) {
                            slide.style.height = `calc(100vh - ${header.clientHeight + document.querySelector('.spotlight-nav-container').clientHeight}px)`;
                        } else if (window.innerWidth > 1300) {
                            const hasMatrix = document.querySelector('.stack_sort_area > * + section')?.classList.contains('ss-icon-matrix');
                            const base = hasMatrix ? header.clientHeight + document.querySelector('.stack_sort_area').children[1].clientHeight : header.clientHeight + document.querySelector('.spotlight-nav-container').clientHeight;
                            slide.style.height = `calc(100vh - ${base}px)`;
                            document.querySelector('.spotlight-wrapper').style.height = `calc(100vh - ${base}px)`;
                        } else {
                            const hasMatrix = document.querySelector('.stack_sort_area > * + section')?.classList.contains('ss-icon-matrix');
                            const base = hasMatrix ? header.clientHeight + document.querySelector('.stack_sort_area').children[1].clientHeight : header.clientHeight + document.querySelector('.spotlight-nav-container').clientHeight;
                            slide.style.minHeight = `calc(100vh - ${base}px)`;
                            document.querySelector('.spotlight-wrapper').style.minHeight = `calc(100vh - ${base}px)`;
                        };
                    };
                    if (firstSection.querySelector('.spotlight-slide')?.style.height || firstSection.querySelector('.spotlight-slide')?.style.minHeight) break;
                    await delay(100);
                };
                while (true) {
                    const styledLinks = document.querySelectorAll('.ss-image-link[style]');
                    const sizedImgs = document.querySelectorAll('.ss-image-link img[height]');
                    if (styledLinks.length === 3 || sizedImgs.length === 3) {
                        const section = document.querySelector('section:has(.ss-image-link[style]), section:has(.ss-image-link img[height])');
                        if (section) section.style.padding = 'min(70px, 7vh) min(20px, 2vw)';
                        for (const el of document.querySelectorAll('.ss-image-link, .ss-image-link img')) {
                            el.style.width = '100%';
                            el.removeAttribute('height');
                        };
                        const imgEls = Array.from(document.querySelectorAll('.ss-image-link img'));
                        const minImgHeight = imgEls.map(img => img.clientHeight).sort((a, b) => a - b)[0];
                        if (minImgHeight > 0) {
                            for (const link of document.querySelectorAll('.ss-image-link')) {
                                link.style.height = `${minImgHeight}px`;
                                link.style.borderRadius = '10px';
                                if (window.innerWidth <= 1000) link.style.width = '100%';
                            };
                            break;
                        };
                    };
                    await delay(100);
                };
                const statsSection = document.querySelectorAll('section:has(.ss-im-icons-list)')[1];
                if (statsSection) {
                    statsSection.style.overflow = 'hidden';
                    const parallaxSection = statsSection.nextElementSibling;
                    if (parallaxSection) {
                        const parallaxImg = parallaxSection.querySelector('img.rellax');
                        if (parallaxImg) {
                            statsSection.appendChild(parallaxImg);
                            parallaxSection.remove();
                            const bgUrl = getComputedStyle(statsSection)['background-image'].match(/url\(["']?([^"')]+)["']?\)/)?.[1];
                            if (bgUrl) parallaxImg.src = bgUrl;
                            parallaxImg.classList.add('parallax-image');
                            statsSection.style.background = 'none';
                        };
                    };
                };
                const locationSection = document.querySelector('.customElement.sideBySide.location');
                if (locationSection) {
                    const carouselInner = locationSection.querySelector('.carousel-inner');
                    if (carouselInner) carouselInner.innerHTML = `<div class="locationSwitch">
                        <div class="inner">
                            <p>Clear Stream Avenue</p>
                            <p>Forest Road</p>
                            <p>Shaw Avenue</p>
                        </div>
                    </div>
                    <div class="item active" data-index="0" role="group" aria-roledescription="Slide" aria-label="Slide 1 of 3: Interactive map of Clear Stream Avenue School" data-ss-slide-announcement="Slide 1 of 3. Interactive map of Clear Stream Avenue School">
                        <div class="spotlight-slide" style="height: initial;">
                            <div class="spotlight-slide-component">
                                <div class="spotlight-image-container">
                                    <iframe src="https://maps.google.com/maps?q=Clear%20Stream%20Avenue%20School%20Valley%20Stream&t=h&z=14&ie=UTF8&iwloc=B&output=embed" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="item" data-index="1" role="group" aria-roledescription="Slide" aria-label="Slide 2 of 3: Interactive map of Forest Road School" data-ss-slide-announcement="Slide 2 of 3. Interactive map of Forest Road School">
                        <div class="spotlight-slide" style="height: initial;">
                            <div class="spotlight-slide-component">
                                <div class="spotlight-image-container">
                                    <iframe src="https://maps.google.com/maps?q=Forest%20Road%20School%20Valley%20Stream&t=h&z=14&ie=UTF8&iwloc=B&output=embed" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="item" data-index="2" role="group" aria-roledescription="Slide" aria-label="Slide 3 of 3: Interactive map of Shaw Avenue School" data-ss-slide-announcement="Slide 3 of 3. Interactive map of Shaw Avenue School">
                        <div class="spotlight-slide" style="height: initial;">
                            <div class="spotlight-slide-component">
                                <div class="spotlight-image-container">
                                    <iframe src="https://maps.google.com/maps?q=Shaw%20Avenue%20School%20Valley%20Stream&t=h&z=14&ie=UTF8&iwloc=B&output=embed" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                </div>
                            </div>
                        </div>
                    </div>`;
                    for (let i = 0; i < carouselInner.querySelectorAll('.locationSwitch p').length; i++) carouselInner.querySelectorAll('.locationSwitch p')[i].addEventListener('click', () => {
                        carouselInner.querySelectorAll('.item').forEach(item => item.classList.remove('active'));
                        carouselInner.querySelectorAll('.item')[i].classList.add('active');
                    });
                };
            } else if (pageTitle.includes('site map')) {
                const pageBody = document.querySelector('.pageBody');
                if (!pageBody) return;
                const siteMapSearch = document.createElement('input');
                siteMapSearch.type = 'text';
                siteMapSearch.placeholder = 'Search site map...';
                siteMapSearch.className = 'sitemap-search';
                pageBody.prepend(siteMapSearch);
                siteMapSearch.focus();
                siteMapSearch.addEventListener('input', event => {
                    const term = event.target.value.toLowerCase();
                    document.querySelectorAll('.sitemap-block').forEach(block => {
                        block.style.display = block.innerText.toLowerCase().includes(term) ? 'flex' : 'none';
                    });
                    const searchSiteButton = document.querySelector('.search-site-button');
                    if (searchSiteButton) searchSiteButton.style.display = term ? 'block' : 'none';
                });
                const masonry = document.createElement('div');
                masonry.className = 'sitemap-masonry desktop';
                const mobileMasonry = document.createElement('div');
                mobileMasonry.className = 'sitemap-masonry mobile';
                const tabletMasonry = document.createElement('div');
                tabletMasonry.className = 'sitemap-masonry tablet';
                const col1 = document.createElement('div');
                const col2 = document.createElement('div');
                const col3 = document.createElement('div');
                const tabletCol1 = document.createElement('div');
                const tabletCol2 = document.createElement('div');
                col1.className = col2.className = col3.className = 'sitemap-column';
                tabletCol1.className = tabletCol2.className = 'sitemap-column';
                const blocks = [];
                function createBlock(block) {
                    const link = block.querySelector('a');
                    const newDiv = document.createElement('div');
                    newDiv.className = 'sitemap-block';
                    newDiv.innerHTML = `<a href="${link.href}">${link.innerText}</a>`;
                    const subList = block.querySelector('ul');
                    if (subList) {
                        const leaves = Array.from(subList.children).filter(li => !li.querySelector('ul') || li.querySelector('ul a'));
                        const branches = Array.from(subList.children).filter(li => li.querySelector('ul'));
                        if (leaves.length) {
                            newDiv.innerHTML += `<hr>`;
                            for (const leaf of leaves) {
                                const leafLink = leaf.querySelector('a');
                                const subLink = document.createElement('a');
                                subLink.className = 'sitemap-sublink';
                                subLink.href = leafLink.href;
                                subLink.innerText = leafLink.innerText;
                                newDiv.appendChild(subLink);
                            };
                        };
                        for (const branch of branches) createBlock(branch);
                    };
                    blocks.push({ name: link.innerText, element: newDiv });
                };
                document.querySelectorAll('.pageBody > ul > li').forEach(createBlock);
                blocks.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })).forEach((blk, i) => {
                    if ((i % 3) === 0) {
                        col1.appendChild(blk.element);
                    } else if ((i % 3) === 1) {
                        col2.appendChild(blk.element);
                    } else {
                        col3.appendChild(blk.element);
                    };
                    if ((i % 2) === 0) {
                        tabletCol1.appendChild(blk.element.cloneNode(true));
                    } else {
                        tabletCol2.appendChild(blk.element.cloneNode(true));
                    };
                    mobileMasonry.appendChild(blk.element.cloneNode(true));
                });
                masonry.append(col1, col2, col3);
                tabletMasonry.append(tabletCol1, tabletCol2);
                pageBody.append(masonry, mobileMasonry, tabletMasonry);
                const oldList = pageBody.querySelector('.pageBody > ul');
                if (oldList) oldList.remove();
                const params = new URLSearchParams(window.location.search);
                if (params.has('s')) {
                    siteMapSearch.value = params.get('s');
                    siteMapSearch.dispatchEvent(new Event('input'));
                };
                const searchSiteButton = document.createElement('button');
                searchSiteButton.className = 'search-site-button btn btn-default';
                searchSiteButton.innerHTML = 'Search Keyword<span aria-hidden="true" class="ss-button-icon"></span>';
                searchSiteButton.style.display = siteMapSearch.value.trim() ? 'block' : 'none';
                searchSiteButton.addEventListener('click', () => {
                    const searchTerm = siteMapSearch.value.trim();
                    if (!searchTerm) return;
                    window.location.href = `${window.location.origin}/search?s=${encodeURIComponent(searchTerm)}`;
                });
                pageBody.appendChild(searchSiteButton);
                return;
            } else if (pageTitle.includes('search results')) {
                const params = new URLSearchParams(window.location.search);
                if (params.has('s')) {
                    const field = document.getElementById('search_field');
                    if (field) field.value = params.get('s');
                    const btn = document.querySelector('.search-btn button');
                    if (btn) btn.click();
                };
            } else if ((document.location.pathname === '/newsletters') || pageTitle.includes('newsletters')) {
                document.querySelectorAll('main img').forEach(img => {
                    img.style.height = '300px';
                    img.style.aspectRatio = '765/990';
                    img.style.borderRadius = '10px';
                });
                if (document.querySelector('main table:has(img)')) {
                    const latestNewsletter = document.querySelector('main table:has(img)').querySelectorAll('td:has(img)')[document.querySelector('main table:has(img)').querySelectorAll('td:has(img)').length - 1];
                    latestNewsletter?.classList.add('latestNewsletter');
                };
                document.querySelectorAll('.ss-component-header-title').forEach(heading => {
                    heading.style.paddingBottom = '10px';
                });
            } else if ((document.location.pathname === '/registration') || pageTitle.includes('registration')) {
                for (let el of document.querySelectorAll('p')) {
                    if (el.innerText.includes('age calculator here')) {
                        el.innerHTML = '';
                        function ageString(startMonth, startDay, startYear, endMonth, endDay, endYear) {
                            const startDate = new Date(Number(startYear), Number(startMonth) - 1, Number(startDay));
                            const endDate = new Date(Number(endYear), Number(endMonth) - 1, Number(endDay));
                            let years = endDate.getFullYear() - startDate.getFullYear();
                            let months = endDate.getMonth() - startDate.getMonth();
                            let days = endDate.getDate() - startDate.getDate();
                            if (days < 0) {
                                const prevMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
                                days += prevMonth.getDate();
                                months--;
                            };
                            if (months < 0) {
                                months += 12;
                                years--;
                            };
                            return `${years} years, ${months} months, and ${days} days old`;
                        };
                        const ageCalculator = document.createElement('form');
                        ageCalculator.className = 'age-calculator';
                        const monthInput = document.createElement('input');
                        monthInput.type = 'number';
                        monthInput.placeholder = 'Month';
                        monthInput.min = '1';
                        monthInput.max = '12';
                        monthInput.required = true;
                        ageCalculator.append(monthInput);
                        const dayInput = document.createElement('input');
                        dayInput.type = 'number';
                        dayInput.placeholder = 'Day';
                        dayInput.min = '1';
                        dayInput.max = '31';
                        dayInput.required = true;
                        ageCalculator.append(dayInput);
                        const yearInput = document.createElement('input');
                        yearInput.type = 'number';
                        yearInput.placeholder = 'Year';
                        yearInput.min = '1900';
                        yearInput.max = new Date().getFullYear();
                        yearInput.required = true;
                        ageCalculator.append(yearInput);
                        const results = document.createElement('div');
                        results.style.marginTop = '10px';
                        results.style.fontWeight = 'bold';
                        results.style.fontSize = '18px';
                        results.innerText = 'Age Calculator';
                        ageCalculator.append(results);
                        el.appendChild(ageCalculator);
                        monthInput.addEventListener('input', () => {
                            if (monthInput.value === '') return;
                            else if (Number(monthInput.value) < 1) monthInput.value = 1;
                            else if (Number(monthInput.value) > 12) monthInput.value = 12;
                            updateAgeCalculatorResults();
                            if (String(Number(monthInput.value)).length === 2) dayInput.focus();
                        });
                        dayInput.addEventListener('input', () => {
                            if (dayInput.value === '') return;
                            else if (Number(dayInput.value) < 1) dayInput.value = 1;
                            else if (Number(dayInput.value) > 31) dayInput.value = 31;
                            updateAgeCalculatorResults();
                            if (String(Number(dayInput.value)).length === 2) yearInput.focus();
                        });
                        yearInput.addEventListener('input', () => {
                            if (yearInput.value === '') return;
                            if (yearInput.value.length != 4) yearInput.value = String(Number(yearInput.value)).padStart(4, '0').slice(0, 4);
                            if ((String(Number(yearInput.value)).length === 4) && (Number(yearInput.value) < 1900)) yearInput.value = 1900;
                            if ((String(Number(yearInput.value)).length === 4) && (Number(yearInput.value) > new Date().getFullYear())) yearInput.value = new Date().getFullYear();
                            if (String(Number(yearInput.value)).length === 4) {
                                updateAgeCalculatorResults();
                            } else {
                                results.innerText = 'Invalid Date';
                                results.classList.add('error');
                            };
                        });
                        function updateAgeCalculatorResults() {
                            if (!monthInput.value || !dayInput.value || !yearInput.value) {
                                results.innerText = 'Invalid Date';
                                results.classList.add('error');
                                return;
                            };
                            const today = new Date();
                            results.innerText = ageString(monthInput.value, dayInput.value, yearInput.value, today.getMonth() + 1, today.getDate(), today.getFullYear());
                            results.classList.remove('error');
                        };
                        break;
                    }
                };
                document.querySelectorAll('iframe').forEach(iframe => {
                    iframe.style.height = 'max-content';
                    iframe.style.aspectRatio = '1 / 0.6';
                });
            } else if (pageTitle.includes('clear stream avenue') || pageTitle.includes('forest road') || pageTitle.includes('shaw avenue')) {
                const firstSection = document.querySelector('.stack_sort_area')?.children[1];
                const secondSection = document.querySelector('.stack_sort_area')?.children[2];
                if ((window.innerWidth >= 1400) && firstSection && secondSection && firstSection.querySelector('.spotlight-container') && secondSection.classList.contains('ss-icon-matrix')) {
                    var schoolSpotlightContainer = document.createElement('div');
                    schoolSpotlightContainer.className = 'school-spotlight-container';
                    schoolSpotlightContainer.appendChild(firstSection);
                    schoolSpotlightContainer.appendChild(secondSection);
                    document.querySelector('.stack_sort_area').insertBefore(schoolSpotlightContainer, document.querySelector('.stack_sort_area').children[1]);
                    const headerImgs = Array.from(document.querySelectorAll('header img')).filter(img => !img.complete);
                    if (headerImgs.length) await Promise.all(headerImgs.map(img => new Promise(resolve => {
                        img.onload = img.onerror = resolve;
                    })));
                    while (!header.hasAttribute('style')) await nextFrame();
                    schoolSpotlightContainer.style.minHeight = `calc(100vh - ${header.getBoundingClientRect().height + (document.querySelector('.breadcrumb')?.getBoundingClientRect()?.height || 0) + document.querySelector('.stack_sort_area')?.children[0]?.getBoundingClientRect()?.height || 0}px)`;
                    const zerothSection = document.querySelector('.stack_sort_area')?.children[0];
                    if (zerothSection) {
                        const map = document.createElement('iframe');
                        map.classList = 'map';
                        map.src = `https://maps.google.com/maps?q=${zerothSection.innerText.replaceAll(' ', '%20')}%20Valley%20Stream&t=h&z=14&ie=UTF8&iwloc=B&output=embed`;
                        map.style.position = 'absolute';
                        map.style.top = '0';
                        map.style.left = '0';
                        map.style.width = '100%';
                        map.style.height = '100%';
                        map.style.border = '0';
                        map.setAttribute('allowfullscreen', '');
                        map.setAttribute('loading', 'lazy');
                        map.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
                        firstSection.appendChild(map);
                        var streetViewID = null;
                        if (pageTitle.includes('clear stream avenue')) streetViewID = '!4v1786576831474!6m8!1m7!1soLFBMvq7_zj11paaPj6HJw!2m2!1d40.66777388399026!2d-73.71761766698346!3f352.8078211522897!4f1.748193650218127!5f0.7820865974627469';
                        if (pageTitle.includes('forest road')) streetViewID = '!4v1786576719675!6m8!1m7!1sCeW_XH_O1xqj4YSuWymCvg!2m2!1d40.65697563021924!2d-73.71545126017608!3f254.80563004648556!4f-0.6121006860575875!5f0.7820865974627469';
                        if (pageTitle.includes('shaw avenue')) streetViewID = '!4v1786576586537!6m8!1m7!1sWd9CkS4f3TMQEescM1srww!2m2!1d40.67196214185895!2d-73.71626139810955!3f71.27697467627694!4f-5.525659656377201!5f0.7820865974627469';
                        if (streetViewID) {
                            const streetView = document.createElement('iframe');
                            streetView.classList = 'street-view';
                            streetView.src = `https://www.google.com/maps/embed?pb=${streetViewID}`;
                            streetView.style.position = 'absolute';
                            streetView.style.top = '0';
                            streetView.style.left = '0';
                            streetView.style.width = '100%';
                            streetView.style.height = '100%';
                            streetView.style.border = '0';
                            streetView.setAttribute('allowfullscreen', '');
                            streetView.setAttribute('loading', 'lazy');
                            streetView.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
                            firstSection.appendChild(streetView);
                        };
                        if (firstSection.querySelector('h2')) {
                            firstSection.querySelector('h2').innerHTML = `<i map aria-hidden="true" class="ss-icon ss-medium-icon ss-circle-icon fa fa-regular fa-map-location-dot" style="display: inline; font-size: 30px; margin-right: 2.5px;"></i> <i street-view aria-hidden="true" class="ss-icon ss-medium-icon ss-circle-icon fa fa-regular fa-street-view" style="display: inline; font-size: 30px; margin-right: 2.5px;"></i> ${firstSection.querySelector('h2').innerHTML}`;
                            firstSection.querySelector('h2 [map]').style.cursor = 'pointer';
                            firstSection.querySelector('h2 [map]').addEventListener('click', () => {
                                firstSection.querySelector('.map')?.classList.toggle('active');
                            });
                            firstSection.querySelector('h2 [street-view]').style.cursor = 'pointer';
                            firstSection.querySelector('h2 [street-view]').addEventListener('click', () => {
                                firstSection.querySelector('.street-view')?.classList.toggle('active');
                            });
                            firstSection.addEventListener('mouseleave', () => {
                                firstSection.querySelector('.map')?.classList.remove('active');
                                firstSection.querySelector('.street-view')?.classList.remove('active');
                            });
                        };
                    };
                };
                // if (document.querySelector('section.ss-calendar-events') && document.querySelector('section.ss-calendar-events .slick-slide')) {
                //     const initials = (pageTitle.includes('clear stream avenue') ? 'CS' : (pageTitle.includes('forest road') ? 'FR' : (pageTitle.includes('shaw avenue') ? 'SA' : ''))).toLowerCase();
                //     const initialsAlt = (pageTitle.includes('clear stream avenue') ? 'CSA' : (pageTitle.includes('forest road') ? 'FRS' : (pageTitle.includes('shaw avenue') ? 'SAS' : ''))).toLowerCase();
                //     const schoolName = (pageTitle.includes('clear stream avenue') ? 'Clear Stream' : (pageTitle.includes('forest road') ? 'Forest Road' : (pageTitle.includes('shaw avenue') ? 'Shaw Avenue' : ''))).toLowerCase();
                //     const schoolNameAlt = (pageTitle.includes('clear stream avenue') ? 'Clear Stream Avenue' : (pageTitle.includes('forest road') ? 'Forest Road School' : (pageTitle.includes('shaw avenue') ? 'Shaw Avenue School' : ''))).toLowerCase();
                //     const schoolNameShort = (pageTitle.includes('clear stream avenue') ? 'Clear Stream' : (pageTitle.includes('forest road') ? 'Forest' : (pageTitle.includes('shaw avenue') ? 'Shaw' : ''))).toLowerCase();
                //     Array.from(document.querySelectorAll('section.ss-calendar-events .slick-slide')).filter(slide => {
                //         const slideText = slide.querySelector('calendar-event').shadowRoot.textContent.trim().toLowerCase();
                //         return !slideText.includes(initials) && !slideText.includes(initialsAlt) && !slideText.includes(schoolName) && !slideText.includes(schoolNameAlt) && !slideText.includes(schoolNameShort);
                //     }).forEach(slide => slide.remove());
                //     // re-index slides
                //     const slidesLeft = Array.from(document.querySelectorAll('section.ss-calendar-events .slick-slide'));
                //     var slideIndex = -4;
                //     for (let slide of slidesLeft) {
                //         slide
                //         slideIndex++;
                //     };
                //     ...unfinished...
                // };
            } else if (pageTitle === 'technology') {
                document.querySelector('title').innerHTML = `${document.querySelector('title').innerHTML.split(' - ')[0]} - ${pageSections[0].title}`;
                if (document.querySelector('.breadcrumb li:last-of-type')) document.querySelector('.breadcrumb li:last-of-type').innerHTML = pageSections[0].title;
            };
        };

        var resizeTimeout;
        var previousWidth = window.innerWidth;
        window.addEventListener('resize', () => {
            const newWidth = window.innerWidth;
            var needsReloading = false;
            if (((previousWidth > 1900) && (newWidth <= 1900)) || ((previousWidth <= 1900) && (newWidth > 1900)) ||
                ((previousWidth > 1300) && (newWidth <= 1300)) || ((previousWidth <= 1300) && (newWidth > 1300)) ||
                ((previousWidth > 1100) && (newWidth <= 1100)) || ((previousWidth <= 1100) && (newWidth > 1100)) ||
                ((previousWidth > 1023) && (newWidth <= 1023)) || ((previousWidth <= 1023) && (newWidth > 1023)) ||
                ((previousWidth > 1000) && (newWidth <= 1000)) || ((previousWidth <= 1000) && (newWidth > 1000)) ||
                ((previousWidth > 800) && (newWidth <= 800)) || ((previousWidth <= 800) && (newWidth > 800)) ||
                ((previousWidth > 767) && (newWidth <= 767)) || ((previousWidth <= 767) && (newWidth > 767)) ||
                ((previousWidth > 576) && (newWidth <= 576)) || ((previousWidth <= 576) && (newWidth > 576))) needsReloading = true;
            if (needsReloading) {
                console.log('The page size changed, and needs reloading.');
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    window.location.reload();
                }, 500);
            } else {
                previousWidth = newWidth;
            };
            changeIconInterval = setInterval(() => {
                if (document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))')) {
                    document.querySelector('.ss-alert-modal-svg-container:not(:has(svg.new))').innerHTML = `<svg class="new" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z"/></svg>`;
                    if (document.querySelector('.ss-alert-modal-cta-button') && (document.querySelector('.ss-alert-modal-cta-button').href === window.location.href)) document.querySelector('.ss-alert-modal-cta-button').remove();
                    setTimeout(() => {
                        document.querySelector('.alert-badge').classList.add('active');
                    }, 100);
                };
                if (!document.querySelector('.ss-alert-modal-svg-container')) clearInterval(changeIconInterval);
            }, 500);
            main = document.querySelector('main');
            footer = document.querySelector('footer');
            main.style.marginBottom = (((window.innerWidth > 1000) && main && footer && footer.clientHeight && (footer.clientHeight > 300)) ? (footer.clientHeight + 6) : 0) + 'px';
        });

        function scrollToHash() {
            if (document.querySelector('.qrCode')) {
                document.querySelector('.qrCode').innerHTML = '';
                document.querySelector('.qrCode').appendChild(QRCode({
                    msg: document.location,
                    pad: 0,
                }));
            };
            if (!window.location.hash || !window.location.hash.split('#')[1]) return;
            var pageSection = pageSections.find(pageSection => pageSection.slug.toLowerCase() === window.location.hash.split('#')[1]);
            if (pageSection) setTimeout(() => {
                if (pageSection.element.clientHeight > 100) {
                    pageSection.element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    var box = pageSection.element.getBoundingClientRect();
                    var body = document.body;
                    var docEl = document.documentElement;
                    window.scrollTo({
                        top: Math.round(box.top + (window.pageYOffset || docEl.scrollTop || body.scrollTop) - (docEl.clientTop || body.clientTop || 0)) - nav.clientHeight - 50,
                        behavior: 'smooth'
                    });
                };
            }, 100);
        };

        window.addEventListener('hashchange', scrollToHash);
    }, 100);
};