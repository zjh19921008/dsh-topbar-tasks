window.__ModuleLoader__.load({
  id: 'dsh-topbar-tasks',
  factory: (require) => {
    let React = require('react');
    let react_jsx_runtime = require('react/jsx-runtime');

    const NS = 'topbarTasks';

    const BAR_HEIGHT = 30;
    const FLOAT_MAX_VISIBLE = 4;   // floating card shows at most this many rows, then scrolls
    const FLOAT_ROW_H = 28;        // px per row incl. gap — keep in sync with .tf-row CSS
    const FLOAT_GAP = 4;

    /** Shared chip markup for the top bar and the floating card (dots / pin icon). */
    function TaskChip(r, t, open, togglePin) {
      return react_jsx_runtime.jsxs('button', {
        type: 'button',
        className: 'tb-chip',
        title: r.ws ? r.ws + ' / ' + r.title : r.title,
        onClick: () => open(r.id),
        children: [
          react_jsx_runtime.jsx('span', { className: 'tb-dot tb-dot-' + r.state }),
          r.ws ? react_jsx_runtime.jsx('span', { className: 'tb-ws', children: r.ws }) : null,
          react_jsx_runtime.jsx('span', { className: 'tb-title', children: r.title }),
          react_jsx_runtime.jsx('span', {
            role: 'button',
            tabIndex: 0,
            className: 'tb-pin' + (r.pinned ? ' tb-pin-on' : ''),
            title: r.pinned ? t('unpin') : t('pin'),
            'aria-label': r.pinned ? t('unpin') : t('pin'),
            'aria-pressed': r.pinned,
            onClick: (e) => { e.stopPropagation(); togglePin?.(r.id); },
            onKeyDown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); togglePin?.(r.id); }
            },
            children: PIN_SVG,
          }),
        ],
      }, r.id);
    }

    const PIN_SVG = react_jsx_runtime.jsx('svg', {
      viewBox: '0 0 16 16',
      width: 12,
      height: 12,
      style: { width: '12px', height: '12px', minWidth: '12px', minHeight: '12px', maxWidth: '12px', maxHeight: '12px' },
      'aria-hidden': true,
      children: react_jsx_runtime.jsx('path', {
        d: 'M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1-.707.707l-.71-.71-3.18 3.18c.16.63.24 1.29.22 1.95-.02.66-.14 1.32-.37 1.94a.5.5 0 0 1-.82.19l-2.83-2.83-3.53 3.53a.5.5 0 0 1-.707-.707l3.53-3.53-2.83-2.83a.5.5 0 0 1 .19-.82c.62-.23 1.28-.35 1.94-.37.66-.02 1.32.06 1.95.22l3.18-3.18-.71-.71a.5.5 0 0 1 .146-.853z',
      }),
    });

    const CSS = [
      // Absolute inside conversation .root (position:relative), spanning its full width above the header.
      `.tb-bar{position:absolute;top:0;left:0;right:0;height:${BAR_HEIGHT}px;z-index:30;display:flex;align-items:center;`,
      'gap:6px;padding:4px 10px;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;',
      'background:var(--dsw-alias-bg-surface,rgba(22,22,26,.92));border-bottom:1px solid var(--dsw-alias-border,rgba(255,255,255,.08));',
      'backdrop-filter:blur(8px);font-size:12px;line-height:1.4;scrollbar-width:none;}',
      '.tb-bar::-webkit-scrollbar{display:none;}',
      '.tb-label{flex:none;color:var(--dsw-alias-text-secondary,#9a9aa5);padding-right:2px;white-space:nowrap;}',
      '.tb-chip{flex:none;display:inline-flex;align-items:center;gap:5px;max-width:240px;',
      'padding:2px 9px;border-radius:999px;cursor:pointer;white-space:nowrap;',
      'background:var(--dsw-alias-bg-raised,rgba(255,255,255,.06));border:1px solid transparent;',
      'color:var(--dsw-alias-text-primary,#e6e6ec);transition:border-color .12s,background .12s;}',
      '.tb-chip:hover{border-color:var(--dsw-alias-accent,#4c8dff);background:var(--dsw-alias-bg-hover,rgba(255,255,255,.10));}',
      '.tb-pin{flex:none;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;',
      'margin:-2px -3px -2px 0;padding:0;border:0;border-radius:50%;cursor:pointer;background:transparent;',
      'color:var(--dsw-alias-text-secondary,#9a9aa5);opacity:.45;transition:opacity .12s,color .12s;}',
      '.tb-chip:hover .tb-pin{opacity:.9;}',
      '.tb-pin:hover{color:var(--dsw-alias-accent,#4c8dff);opacity:1;}',
      '.tb-pin-on{opacity:1;color:var(--dsw-alias-accent,#4c8dff);transform:rotate(-45deg);}',
      // Hard rule: the host's global stylesheet sizes bare `svg{width:.875em…}`.
      // Inline styles beat it only if they win specificity — attribute width alone
      // does NOT (observed: a full-panel pin glyph over the sidebar persisted past
      // width/height attributes). PinIcon / PIN_SVG therefore set explicit px inline
      // styles, and this belt caps any stray svg inside our own subtrees as backup.
      '.tb-pin svg,.tf-root svg{display:block;width:12px;height:12px;fill:currentColor;max-width:14px;max-height:14px;}',
      '.tb-ws{flex:none;font-weight:600;font-size:11px;padding:0 5px;border-radius:4px;',
      'background:var(--dsw-alias-tag-bg,rgba(76,141,255,.16));color:var(--dsw-alias-tag-fg,#8ab4ff);',
      'max-width:110px;overflow:hidden;text-overflow:ellipsis;}',
      '.tb-title{overflow:hidden;text-overflow:ellipsis;}',
      '.tb-dot{flex:none;width:8px;height:8px;border-radius:50%;corner-shape:round;}',
      '.tb-dot-ongoing{background:var(--dsw-alias-state-business-primary,#3b82f6);animation:tb-pulse 1.2s ease-in-out infinite;}',
      '.tb-dot-warning{background:var(--dsw-alias-state-warn-primary,#f59e0b);}',
      '.tb-dot-done{background:var(--dsw-alias-state-success-primary,#22c55e);}',
      '.tb-dot-error{background:var(--dsw-alias-state-error-primary,#ef4444);}',
      '.tb-dot-idle{background:var(--dsw-alias-text-secondary,#9a9aa5);opacity:.5;}',
      '@keyframes tb-pulse{0%,100%{opacity:1}50%{opacity:.35}}',
      // Push the conversation header down when our bar is present. Scoped to data-phase roots so other pages' headers are unaffected.
      `div[data-phase]:has([data-topbar-tasks]) header[data-window-drag]{margin-top:${BAR_HEIGHT}px;}`,
      // --- floating corner card (shell.overlay), visible on non-conversation pages ---
      // z-index stays below the app's dialog layer: a modal opening over this corner
      // must not be blocked by our overlay entry.
      '.tf-root{position:fixed;right:16px;bottom:16px;z-index:5;display:flex;flex-direction:column;',
      'align-items:flex-end;gap:8px;font-size:12px;line-height:1.4;color:var(--dsw-alias-text-primary,#e6e6ec);pointer-events:auto;}',
      // Hidden while a conversation panel is mounted — the top bar owns that page.
      // (the overlay layer itself carries pointer-events:none, so :has() over its
      //  sibling subtrees is safe here; see apply() for the runtime class toggle)
      '.tf-hidden{display:none;}',
      // The frame's overlay layer is pointer-events:none but re-enables events on
      // direct children (.overlayLayer > *); keep the badge/card explicit anyway.
      '.tf-card,.tf-badge{pointer-events:auto;}',
      '.tf-card{width:248px;background:var(--dsw-alias-bg-surface,rgba(22,22,26,.94));',
      'border:1px solid var(--dsw-alias-border,rgba(255,255,255,.10));border-radius:12px;padding:8px;',
      'box-shadow:0 8px 28px rgba(0,0,0,.35);backdrop-filter:blur(10px);overflow:hidden;',
      'max-height:' + (FLOAT_MAX_VISIBLE * FLOAT_ROW_H + FLOAT_GAP + 16) + 'px;',
      'opacity:0;transform:translateY(6px) scale(.98);pointer-events:none;',
      'transition:opacity .16s ease,transform .16s ease,max-height .16s ease;}',
      '.tf-root:hover .tf-card,.tf-card:focus-within{opacity:1;transform:none;pointer-events:auto;}',
      '.tf-list{display:flex;flex-direction:column;gap:' + FLOAT_GAP + 'px;overflow-y:auto;overscroll-behavior:contain;',
      'max-height:' + (FLOAT_MAX_VISIBLE * (FLOAT_ROW_H + FLOAT_GAP) - FLOAT_GAP) + 'px;scrollbar-width:thin;}',
      '.tf-row{flex:none;display:flex;align-items:center;gap:7px;height:' + FLOAT_ROW_H + 'px;padding:0 8px;',
      'border-radius:8px;cursor:pointer;background:transparent;border:0;width:100%;text-align:left;',
      'color:inherit;transition:background .12s;}',
      '.tf-row:hover{background:var(--dsw-alias-bg-hover,rgba(255,255,255,.08));}',
      '.tf-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.tf-ws{flex:none;font-weight:600;font-size:10px;padding:0 5px;border-radius:4px;max-width:84px;',
      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;',
      'background:var(--dsw-alias-tag-bg,rgba(76,141,255,.16));color:var(--dsw-alias-tag-fg,#8ab4ff);}',
      '.tf-pin{flex:none;display:inline-flex;width:14px;height:14px;opacity:.4;cursor:pointer;border:0;padding:0;',
      'background:transparent;color:var(--dsw-alias-text-secondary,#9a9aa5);}',
      '.tf-row:hover .tf-pin{opacity:.9;}.tf-pin:hover{color:var(--dsw-alias-accent,#4c8dff);opacity:1;}',
      '.tf-pin-on{opacity:1;color:var(--dsw-alias-accent,#4c8dff);transform:rotate(-45deg);}',
      '.tf-pin svg{width:11px;height:11px;fill:currentColor;display:block;}',
      '.tf-badge{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;',
      'cursor:default;user-select:none;background:var(--dsw-alias-bg-surface,rgba(22,22,26,.92));',
      'border:1px solid var(--dsw-alias-border,rgba(255,255,255,.10));backdrop-filter:blur(8px);',
      'box-shadow:0 4px 16px rgba(0,0,0,.3);font-weight:600;}',
      '.tf-count{min-width:16px;height:16px;padding:0 4px;border-radius:999px;display:inline-flex;',
      'align-items:center;justify-content:center;font-size:10px;font-weight:700;',
      'background:var(--dsw-alias-accent,#4c8dff);color:#fff;}',
      '.tf-dotcol{display:flex;flex-direction:column;gap:3px;}',
      '.tf-empty{padding:2px 4px;color:var(--dsw-alias-text-secondary,#9a9aa5);}',
    ].join('');

    /** Sidebar-style dot state for one session row (mirrors sessionNode/sessionStatuses in dsh-client-ui-workspace). */
    function dotState(summary, status, lastTurn) {
      const kind = status && status.pendingInteraction ? status.pendingInteraction.kind : undefined;
      if (kind === 'approval' || kind === 'plan-review' || kind === 'question') return 'warning';
      const running = status ? status.running : summary.running;
      if (running === true) return 'ongoing';
      // User-approved rule: the LAST reply ended in an error → red dot.
      // chat snapshot carries a `turn-error` node per failed turn (dsh-client-ui-chat).
      if (lastTurn != null && lastTurn.error != null) return 'error';
      if (status && status.completionUnread === true) return 'done';
      return null;
    }

    /**
     * Watches the `chat` conversation target of every materialized session and
     * publishes Map<sessionId, {error:{code,message}|null}>.
     * Bindings are borrow-only (sessions.binding returns undefined until a
     * session is retained/opened), so unopened sessions have no error dot until
     * they are opened somewhere; retaining them all here would open one live
     * host stream per session, which is too heavy for a top bar.
     */
    function createTurnWatcher(ctx) {
      const listeners = new Map(); // sessionId -> unsubscribe
      let cache = new Map();       // sessionId -> {error:{code,message}|null} | null
      const subscribers = new Set();
      let timer = null;
      let disposed = false;
      const notify = () => { for (const l of subscribers) l(); };
      const bump = () => {
        if (timer == null && !disposed) {
          timer = setTimeout(() => { timer = null; recompute(); notify(); }, 150);
        }
      };
      const computeOne = (id) => {
        let snap;
        try { snap = ctx.uiConversation.binding(id).target('chat').getSnapshot(); } catch { return null; }
        if (!snap) return null;
        let errorTurn = -1, error = null;
        const nodes = snap.nodes.values();
        for (let i = nodes.length - 1; i >= 0; i--) {
          const n = nodes[i];
          if (n.kind === 'turn-error') { errorTurn = n.data.turn; error = { code: n.data.code, message: n.data.message }; break; }
        }
        // A turn opened after the failed one means the error is no longer the last reply.
        const order = snap.timeline && snap.timeline.turnOrder;
        if (error != null && order && order.length && order[order.length - 1] > errorTurn) error = null;
        return { error };
      };
      const recompute = () => {
        // Copy-on-write: useSyncExternalStoreWithSelector skips the selector when
        // getSnapshot() returns the same reference, so mutating one Map in place
        // would freeze every chip at its mount-time value. Publish a new Map.
        const next = new Map();
        for (const id of listeners.keys()) next.set(id, computeOne(id));
        cache = next;
      };
      const sync = () => {
        if (disposed) return;
        const ids = new Set(ctx.sessions.list.getSnapshot().ids);
        let changed = false;
        for (const [id, off] of listeners) {
          if (!ids.has(id)) { off(); listeners.delete(id); changed = true; }
        }
        for (const id of ids) {
          if (listeners.has(id)) continue;
          let binding;
          try { binding = ctx.uiConversation.binding(id); } catch { continue; }
          const source = binding.target('chat');
          const stop = source.subscribe(bump);
          listeners.set(id, stop);
          changed = true;
        }
        if (changed) { recompute(); notify(); }
      };
      const offList = ctx.sessions.list.subscribe(sync);
      sync();
      return {
        getSnapshot() { return cache; },
        subscribe(listener) { subscribers.add(listener); return () => { subscribers.delete(listener); }; },
        dispose() {
          disposed = true;
          if (timer != null) clearTimeout(timer);
          offList();
          for (const off of listeners.values()) off();
          listeners.clear();
          subscribers.clear();
          cache = new Map();
        },
      };
    }

    /**
     * Pin store: sessions the user pinned stay in the bar even after their dot
     * state clears (task finished and read). Persisted per browser profile;
     * copy-on-write Set so useSyncExternalStoreWithSelector sees new references.
     * subscribe() yields a bound listener, matching the snapshot-store contract
     * ctx.contextMenus.observe sources expect (listener already receives the value).
     *
     * Persistence model: pins are stored as {id, title, ts} records that SURVIVE
     * refresh. A pin whose session is not currently in sessions.list stays in
     * storage — on a fresh page load the sidebar only materializes sessions once
     * they are opened, so pruning on absence would wipe every pin (this was the
     * original bug). Records still unseen after PIN_TTL_MS across successive
     * loads are dropped (covers deleted/archived sessions the client never
     * announces). Titles are cached so a chip shows its name immediately even
     * before the session summary has loaded.
     */
    const PIN_TTL_MS = 14 * 24 * 3600 * 1000;

    function createPinStore(ctx) {
      const KEY = 'dsh-topbar-tasks:pins';
      let pins = new Map(); // sessionId -> {title, ts}
      try {
        const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
        const now = Date.now();
        if (Array.isArray(raw)) {
          for (const item of raw) {
            if (typeof item === 'string') { pins.set(item, { title: '', ts: now }); continue; } // v0.2.0 format
            if (item && typeof item.id === 'string') pins.set(item.id, { title: item.title || '', ts: item.ts || now });
          }
        }
      } catch { pins = new Map(); }
      const subscribers = new Map(); // wrapper -> original listener
      let view = new Set(pins.keys());
      let persistTimer = null;
      const notify = () => { for (const w of subscribers.keys()) w(); };
      const setPins = (next) => {
        pins = next;
        view = new Set(pins.keys());
        if (persistTimer == null) {
          persistTimer = setTimeout(() => {
            persistTimer = null;
            try { localStorage.setItem(KEY, JSON.stringify([...pins].map(([id, m]) => ({ id, title: m.title, ts: m.ts })))); } catch {}
          }, 250);
        }
        notify();
      };
      return {
        getSnapshot() { return view; },
        titleOf(id) { return pins.get(id)?.title || ''; },
        subscribe(listener) {
          const wrapped = () => { listener(view); };
          subscribers.set(wrapped, listener);
          return () => { subscribers.delete(wrapped); };
        },
        toggle(id, title) {
          const next = new Map(pins);
          if (next.has(id)) next.delete(id); else next.set(id, { title: title || '', ts: Date.now() });
          setPins(next);
        },
        /** Refresh cached title / last-seen timestamp for live sessions. */
        touch() {
          const list = ctx.sessions.list.getSnapshot();
          const now = Date.now();
          let changed = false;
          const next = new Map(pins);
          for (const id of list.ids) {
            const rec = next.get(id);
            if (!rec) continue;
            const summary = list.byId[id];
            const title = (summary?.title && String(summary.title).trim()) || summary?.displayTitle || rec.title;
            if (title !== rec.title || now - rec.ts > 60 * 1000) { next.set(id, { title, ts: now }); changed = true; }
          }
          if (changed) setPins(next);
        },
        /** Sweep records unseen for longer than PIN_TTL_MS (runs at startup). */
        sweep() {
          const cutoff = Date.now() - PIN_TTL_MS;
          let changed = false;
          const next = new Map();
          for (const [id, rec] of pins) { if (rec.ts >= cutoff) next.set(id, rec); else changed = true; }
          if (changed) setPins(next);
        },
      };
    }

    /**
     * Register one pin/unpin action on every context menu whose target carries
     * a `sessionId` (sidebar session rows target:'session', header menus target:'sessionHeader').
     * observe includes the locale dictionary and the pin store so an open menu
     * re-resolves its label live (ctx-menu registry calls input.subscribe(prepare)).
     */
    function registerSessionPinMenu(ctx, pinStore) {
      const t = ctx.locale.bind(NS);
      const resolve = (target) => {
        if (!target || typeof target.sessionId !== 'string') return [];
        const pinned = pinStore.getSnapshot().has(target.sessionId);
        return [{
          id: 'topbar',
          label: t(pinned ? 'menu.unpin' : 'menu.pin'),
          icon: { key: NS + '.pin' },
          run: () => { pinStore.toggle(target.sessionId, target.displayTitle); },
        }];
      };
      for (const kind of ['session', 'sessionHeader']) {
        ctx.effect(
          () => ctx.contextMenus.register({
            id: 'topbar-tasks.' + kind,
            target: kind,
            order: 900,
            observe: () => [ctx.locale, pinStore],
            resolve,
          }),
          'topbar-tasks:context-menu:' + kind,
        );
      }
    }

    function TopBarTasks(props) {
      const { useSessions, useSessionStatus, useWorkspaces } = props;
      const t = typeof props.t === 'function' ? props.t : (k) => (k === 'label' ? '任务' : '运行中的任务');

      // Own the CSS once; header margin is driven by :has([data-topbar-tasks]) so it auto-clears when rows empty.
      React.useLayoutEffect(() => {
        if (document.querySelector('style[data-plugin="dsh-topbar-tasks"]')) return;
        const style = document.createElement('style');
        style.dataset.plugin = 'dsh-topbar-tasks';
        style.textContent = CSS;
        document.head.appendChild(style);
        return () => { style.remove(); };
      }, []);

      const list = useSessions((s) => s);
      const statuses = useSessionStatus((s) => s);
      const errors = props.hooks?.turnErrors ? props.hooks.turnErrors((m) => m, (a, b) => a === b) : null;
      const pins = props.hooks?.pins ? props.hooks.pins((s) => s, (a, b) => a === b) : new Set();
      const snap = useWorkspaces((s) => s);
      const workspaces = snap.items;

      const wsTitleById = React.useMemo(() => {
        const m = new Map();
        for (const w of workspaces) m.set(w.workspaceId, w.title || w.path.split(/[\\/]/).pop() || w.path);
        return m;
      }, [workspaces]);

      const wsTitleBySession = React.useMemo(() => {
        const m = new Map();
        for (const w of workspaces) {
          const label = w.title || w.path.split(/[\\/]/).pop() || w.path;
          for (const sid of w.sessionIds) m.set(sid, label);
        }
        return m;
      }, [workspaces]);

      const archived = React.useMemo(() => new Set(snap.archivedSessionIds), [snap.archivedSessionIds]);

      const rows = React.useMemo(() => {
        const out = [];
        // Sessions materialized in the sidebar (live status/title) plus pinned ids
        // that survived a refresh but are not loaded yet — those render from the
        // cached pin record so the bar is never empty after reload.
        const ids = new Set(list.ids);
        if (pins) for (const id of pins) ids.add(id);
        for (const id of ids) {
          const summary = list.byId[id];
          if (summary && (summary.blank || summary.origin === 'subagent') || archived.has(id)) continue;
          const status = summary && (statuses.get ? statuses.get(id) : statuses[id]);
          const turn = errors && (errors.get ? errors.get(id) : errors[id]);
          const state = summary ? dotState(summary, status, turn) : null;
          const pinned = pins && pins.has(id);
          // Visibility rule: any live signal (running / awaiting input / error / unread-done)
          // keeps the chip regardless of pin — so unpinning a RUNNING task does NOT remove
          // it; it stays until its state clears naturally (same as a never-pinned task).
          // Pin adds two things only: persistence past completion/read, and rendering from
          // cache while the session isn't loaded yet. A pinned-but-UNLOADED row has no live
          // status to fall back on, so once unpinned it disappears immediately.
          if (state === null && !pinned) continue; // covers unloaded rows too: state is null when summary==null
          const ws = wsTitleBySession.get(id)
            ?? (summary && summary.cwd ? summary.cwd.split(/[\\/]/).pop() : '');
          out.push({
            id,
            state: state || 'idle',
            pinned,
            ws,
            title: (summary && ((summary.title && String(summary.title).trim()) || summary.displayTitle)) || props.pinTitle?.(id) || id,
            updatedAt: (summary && summary.updatedAt) || 0,
          });
        }
        out.sort((a, b) => (a.state === 'ongoing' ? 0 : 1) - (b.state === 'ongoing' ? 0 : 1) || b.updatedAt - a.updatedAt);
        return out.slice(0, 24);
      }, [list, statuses, archived, wsTitleBySession, errors, pins]);

      // The scrollbar is hidden for looks, and a plain vertical wheel does not scroll
      // horizontal-only containers — map vertical wheel to horizontal scroll ourselves.
      // Native listener with passive:false so preventDefault works (React's onWheel is passive).
      const barRef = React.useRef(null);
      const hasRows = rows.length > 0;
      React.useLayoutEffect(() => {
        const el = barRef.current;
        if (!el) return;
        const onWheel = (e) => {
          if (el.scrollWidth <= el.clientWidth) return; // nothing hidden: let the page scroll
          if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // trackpad horizontal swipe: native behavior
          const max = el.scrollWidth - el.clientWidth;
          const atEdge = (e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1);
          if (atEdge) return; // at either end, hand the wheel back to the page
          e.preventDefault();
          const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
          el.scrollLeft += e.deltaY * unit;
        };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => { el.removeEventListener('wheel', onWheel); };
      }, [hasRows]);

      if (rows.length === 0) return null;

      const open = (id) => {
        try { props.openSession?.(id); } catch {}
      };

      const pinIcon = PIN_SVG;

      return react_jsx_runtime.jsx('div', {
        className: 'tb-bar',
        ref: barRef,
        'data-topbar-tasks': '',
        role: 'navigation',
        'aria-label': t('barLabel'),
        children: [
          react_jsx_runtime.jsx('span', { className: 'tb-label', children: t('label') }),
          ...rows.map((r) => TaskChip(r, t, open, props.togglePin)),
        ],
      });
    }

    /**
     * Floating corner card for non-conversation pages (plugins, market, settings…).
     * Mounted in shell.overlay so it survives panel switches. Vertical list of the
     * same rows as the top bar: collapsed badge until hovered, at most
     * FLOAT_MAX_VISIBLE rows visible, wheel-scrolls beyond that. Hidden while a
     * conversation panel (div[data-phase]) is mounted — the top bar owns that page.
     */
    function FloatTasks(props) {
      const { useSessions, useSessionStatus, useWorkspaces } = props;
      const t = typeof props.t === 'function' ? props.t : (k) => (k === 'label' ? '任务' : '运行中的任务');

      const list = useSessions((s) => s);
      const statuses = useSessionStatus((s) => s);
      const errors = props.hooks?.turnErrors ? props.hooks.turnErrors((m) => m, (a, b) => a === b) : null;
      const pins = props.hooks?.pins ? props.hooks.pins((s) => s, (a, b) => a === b) : new Set();
      const snap = useWorkspaces((s) => s);
      const workspaces = snap.items;

      // CSS is owned by the top bar entry, but the float may mount on a page with
      // no conversation header — inject it here too (idempotent by dataset).
      React.useLayoutEffect(() => {
        if (document.querySelector('style[data-plugin="dsh-topbar-tasks"]')) return;
        const style = document.createElement('style');
        style.dataset.plugin = 'dsh-topbar-tasks';
        style.textContent = CSS;
        document.head.appendChild(style);
      }, []);

      const wsTitleBySession = React.useMemo(() => {
        const m = new Map();
        for (const w of workspaces) {
          const label = w.title || w.path.split(/[\\/]/).pop() || w.path;
          for (const sid of w.sessionIds) m.set(sid, label);
        }
        return m;
      }, [workspaces]);

      const archived = React.useMemo(() => new Set(snap.archivedSessionIds), [snap.archivedSessionIds]);

      const rows = React.useMemo(() => {
        const out = [];
        const ids = new Set(list.ids);
        if (pins) for (const id of pins) ids.add(id);
        for (const id of ids) {
          const summary = list.byId[id];
          if (summary && (summary.blank || summary.origin === 'subagent') || archived.has(id)) continue;
          const status = summary && (statuses.get ? statuses.get(id) : statuses[id]);
          const turn = errors && (errors.get ? errors.get(id) : errors[id]);
          const state = summary ? dotState(summary, status, turn) : null;
          const pinned = pins && pins.has(id);
          if (state === null && !pinned) continue;
          const ws = wsTitleBySession.get(id)
            ?? (summary && summary.cwd ? summary.cwd.split(/[\\/]/).pop() : '');
          out.push({
            id,
            state: state || 'idle',
            pinned,
            ws,
            title: (summary && ((summary.title && String(summary.title).trim()) || summary.displayTitle)) || props.pinTitle?.(id) || id,
            updatedAt: (summary && summary.updatedAt) || 0,
          });
        }
        out.sort((a, b) => (a.state === 'ongoing' ? 0 : 1) - (b.state === 'ongoing' ? 0 : 1) || b.updatedAt - a.updatedAt);
        return out.slice(0, 24);
      }, [list, statuses, archived, wsTitleBySession, errors, pins]);

      // Hide on conversation pages: watch for div[data-phase] (ConversationMainPanel root).
      const [onConv, setOnConv] = React.useState(false);
      React.useLayoutEffect(() => {
        const probe = () => setOnConv(!!document.querySelector('div[data-phase]'));
        probe();
        const mo = new MutationObserver(probe);
        mo.observe(document.body, { childList: true, subtree: true });
        return () => mo.disconnect();
      }, []);

      const rootRef = React.useRef(null);
      const hasRows = rows.length > 0;

      // Wheel: native overflow scrolling handles .tf-list; this fallback only guards
      // against the overlay layer swallowing vertical wheel events.
      React.useLayoutEffect(() => {
        const el = rootRef.current?.querySelector('.tf-list');
        if (!el) return;
        const onWheel = (e) => {
          const max = el.scrollHeight - el.clientHeight;
          if (max <= 0) return;                       // nothing to scroll — let the page handle it
          if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
          const atEdge = (e.deltaY < 0 && el.scrollTop <= 0) || (e.deltaY > 0 && el.scrollTop >= max - 1);
          if (atEdge) return;                         // reached top/bottom — bubble out
          e.preventDefault();
          const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
          el.scrollTop += e.deltaY * unit;
        };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => { el.removeEventListener('wheel', onWheel); };
      }, [rows.length]);

      if (!hasRows || onConv) return null;

      const open = (id) => { try { props.openSession?.(id); } catch {} };

      return react_jsx_runtime.jsxs('div', {
        className: 'tf-root',
        ref: rootRef,
        'data-topbar-float': '',
        role: 'navigation',
        'aria-label': t('barLabel'),
        children: [
          react_jsx_runtime.jsx('div', { className: 'tf-card', children: react_jsx_runtime.jsx('div', {
            className: 'tf-list',
            children: rows.length === 0
              ? react_jsx_runtime.jsx('div', { className: 'tf-empty', children: t('floatEmpty') })
              : rows.map((r) => react_jsx_runtime.jsxs('button', {
                type: 'button',
                className: 'tf-row',
                title: r.ws ? r.ws + ' / ' + r.title : r.title,
                onClick: () => open(r.id),
                children: [
                  react_jsx_runtime.jsx('span', { className: 'tb-dot tb-dot-' + r.state }),
                  r.ws ? react_jsx_runtime.jsx('span', { className: 'tf-ws', children: r.ws }) : null,
                  react_jsx_runtime.jsx('span', { className: 'tf-title', children: r.title }),
                  react_jsx_runtime.jsx('span', {
                    role: 'button',
                    tabIndex: 0,
                    className: 'tf-pin' + (r.pinned ? ' tf-pin-on' : ''),
                    title: r.pinned ? t('unpin') : t('pin'),
                    'aria-label': r.pinned ? t('unpin') : t('pin'),
                    'aria-pressed': r.pinned,
                    onClick: (e) => { e.stopPropagation(); props.togglePin?.(r.id); },
                    onKeyDown: (e) => {
                      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); props.togglePin?.(r.id); }
                    },
                    children: PIN_SVG,
                  }),
                ],
              }, r.id)),
          }) }),
          react_jsx_runtime.jsxs('div', { className: 'tf-badge', children: [
            react_jsx_runtime.jsx('span', { children: t('label') }),
            react_jsx_runtime.jsx('span', { className: 'tf-count', children: String(rows.length) }),
          ] }),
        ],
      });
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, {
        // NOTE: DSH locale dictionaries are FLAT — keys like "menu.copyMarkdown" are literal
        // strings (see dsh-session-log-export bundle). Nested objects do not resolve: t('menu.pin')
        // would return the raw key. Keep dotted keys flat.
        zh: { label: '任务', barLabel: '运行中的任务', pin: '钉住：完成后保留在任务栏', unpin: '取消钉住', floatEmpty: '暂无进行中的任务', 'menu.pin': '加入顶部任务栏', 'menu.unpin': '移出顶部任务栏' },
        en: { label: 'Tasks', barLabel: 'Running tasks', pin: 'Pin: keep in the bar after completion', unpin: 'Unpin', floatEmpty: 'No active tasks', 'menu.pin': 'Add to top task bar', 'menu.unpin': 'Remove from top task bar' },
      }), 'topbar-tasks:dictionaries');

      // Context-menu icon key (contextMenu.icon list slot, root scope).
      // Must carry explicit width/height: the menu renders icons without a sizing
      // host class, and an unsized <svg viewBox> falls back to the UA default and
      // paints enormous (observed: a ~300px pin glyph over the sidebar panel).
      const PIN_PATH = 'M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1-.707.707l-.71-.71-3.18 3.18c.16.63.24 1.29.22 1.95-.02.66-.14 1.32-.37 1.94a.5.5 0 0 1-.82.19l-2.83-2.83-3.53 3.53a.5.5 0 0 1-.707-.707l3.53-3.53-2.83-2.83a.5.5 0 0 1 .19-.82c.62-.23 1.28-.35 1.94-.37.66-.02 1.32.06 1.95.22l3.18-3.18-.71-.71a.5.5 0 0 1 .146-.853z';
      const PinIcon = () => react_jsx_runtime.jsx('svg', {
        viewBox: '0 0 16 16',
        'aria-hidden': true,
        width: 14,
        height: 14,
        style: { width: '14px', height: '14px', minWidth: '14px', minHeight: '14px', maxWidth: '14px', maxHeight: '14px', flex: 'none' },
        fill: 'currentColor',
        children: react_jsx_runtime.jsx('path', { d: PIN_PATH }),
      });
      ctx.effect(
        () => ctx.slots.inject('contextMenu.icon', () => ctx.slots.register({ name: 'contextMenu.icon', key: NS + '.pin' }, PinIcon)),
        'topbar-tasks:menu-icon',
      );

      const watcher = createTurnWatcher(ctx);
      ctx.effect(() => () => watcher.dispose(), 'topbar-tasks:turn-watcher');

      const pinStore = createPinStore(ctx);
      registerSessionPinMenu(ctx, pinStore);
      // Pins survive refresh: only drop a pin when the host reports the session is
      // truly gone (deleted/archived → `session-remove` on the sessions.list source),
      // or when its record has been unseen for PIN_TTL_MS across loads.
      ctx.effect(() => {
        pinStore.sweep();
        const offList = ctx.sessions.list.subscribe(pinStore.touch);
        return () => { offList(); };
      }, 'topbar-tasks:pin-persist');

      // Register into conversation.header.leading (root-scope list slot). The bar renders position:absolute
      // against .root, spanning full width above the header. One-shot ctx.effect avoids re-registration collisions.
      const floatInject = () => ({ openSession: (id) => ctx.uiWorkspace.openSession(id), togglePin: (id) => pinStore.toggle(id, pinStore.titleOf(id)), pinTitle: (id) => pinStore.titleOf(id), hooks: { turnErrors: watcher, pins: pinStore } });
      ctx.effect(
        () => ctx.slots.register(
          { name: 'conversation.header.leading', id: 'topbar-tasks', locale: NS, inject: floatInject },
          TopBarTasks,
        ),
        'topbar-tasks:header-leading',
      );

      // Floating corner card in the frame-wide overlay layer, for non-conversation
      // pages (plugins / market / settings…). shell.overlay is a root-scope list
      // slot — additive beside shipped entries; its layer is pointer-events:none
      // but the frame re-enables events on direct children (.overlayLayer > *).
      // Hidden via MutationObserver while a conversation panel (div[data-phase])
      // is mounted; the top bar owns that page.
      ctx.effect(
        () => ctx.slots.inject('shell.overlay', () => ctx.slots.register(
          { name: 'shell.overlay', id: 'topbar-tasks.float', order: 90, locale: NS, inject: floatInject },
          FloatTasks,
        )),
        'topbar-tasks:float-overlay',
      );
    }

    // Client cordis registry accepts a function or {apply} object directly.
    // A symbol-keyed wrapper object is not understood by the browser loader
    // (unwrapExports only handles .default/__esModule) and fails registration.
    return {
      name: 'dsh-topbar-tasks',
      inject: ['locale', 'slots', 'sessions', 'uiConversation', 'uiWorkspace', 'contextMenus'],
      apply,
    };
  },
});
