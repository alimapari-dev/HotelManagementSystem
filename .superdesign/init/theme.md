Manrope Variable. Admin 12/13/15/20/30/34 px. Gutters 16?60, gaps 8?22px. Radius 14?30px. Shadow 0 8px 22px #0002. Breakpoints 600,760,960,1200.
.portal-admin {
  --bg: #0b0f10;
  --bg-deep: #080c0d;
  --surface: #191e20;
  --surface-2: #23292b;
  --surface-3: #303738;
  --line: #ffffff12;
  --line-strong: #ffffff21;
  --text: #f4f7f6;
  --text-2: #d5dedd;
  --muted: #a1acae;
  --accent: #60efc1;
  --accent-strong: #11785e;
  --accent-bg: #58e9bf1c;
  --ok: var(--accent);
  --gutter: clamp(16px, 3vw, 60px);
  flex-direction: column;
  color: var(--text);
}
/* Design tokens: dark plum surfaces, one lilac accent (matches the guest app). */
:root {
  --bg: #141017;
  --bg-deep: #100c13;
  --surface: #1d1722;
  --surface-2: #261e2c;
  --surface-3: #2f2636;
  --line: rgb(236 226 245 / 0.09);
  --line-strong: #3a2f43;
  --text: #efe9f3;
  --text-2: #d3c9dc;
  --muted: #a89eb1;
  --accent: #c4a3e0;
  --accent-strong: #8a5cb8;
  --accent-bg: rgb(196 163 224 / 0.12);
  --danger: #f08a8a;
  --danger-bg: rgb(240 138 138 / 0.12);
  --ok: #6fcf97;
  --ok-bg: rgb(111 207 151 / 0.12);
  --radius: 14px;
  color-scheme: dark;
}
## styles.css
`client/src/styles.css`
CSS
```css
/* Design tokens: dark plum surfaces, one lilac accent (matches the guest app). */
:root {
  --bg: #141017;
  --bg-deep: #100c13;
  --surface: #1d1722;
  --surface-2: #261e2c;
  --surface-3: #2f2636;
  --line: rgb(236 226 245 / 0.09);
  --line-strong: #3a2f43;
  --text: #efe9f3;
  --text-2: #d3c9dc;
  --muted: #a89eb1;
  --accent: #c4a3e0;
  --accent-strong: #8a5cb8;
  --accent-bg: rgb(196 163 224 / 0.12);
  --danger: #f08a8a;
  --danger-bg: rgb(240 138 138 / 0.12);
  --ok: #6fcf97;
  --ok-bg: rgb(111 207 151 / 0.12);
  --radius: 14px;
  color-scheme: dark;
}
:root {
  font-family: "Manrope Variable", system-ui, sans-serif;
  color: var(--text);
  background: var(--bg);
}
html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}
.status-page {
  min-height: 100vh;
  padding: 24px;
  box-sizing: border-box;
}
main {
  max-width: 580px;
  margin: 12vh auto 0;
  padding: 28px;
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  background: var(--surface);
}
h1 { margin: 0 0 24px; font-size: clamp(1.5rem, 4vw, 2.25rem); }
dl { margin: 0; }
dl div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 12px 0; border-top: 1px solid var(--line-strong); }
dd { margin: 0; color: #a7f3d0; }
.status-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--line-strong);
}
.status-nav-link {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--accent-strong);
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}
.status-nav-link:hover {
  background: var(--accent-strong);
}

.room-editor {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #f8fafc;
}

.editor-toolbar {
  position: fixed;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(29, 23, 34, 0.94);
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 16px rgba(20, 16, 23, 0.08);
  color: var(--text);
}

.editor-toolbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.editor-title {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text);
}

.editor-count,
.editor-stat {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
}

.unit-toggle {
  display: inline-flex;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  overflow: hidden;
  background: var(--surface);
}

.unit-btn {
  padding: 6px 10px;
  border: none;
  background: transparent;
  color: var(--text-2);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.unit-btn.is-active {
  background: var(--bg);
  color: #ffffff;
}

.editor-btn-active {
  border-color: var(--accent);
  background: var(--accent-bg);
  color: var(--accent);
}

.editor-btn-active:hover:not(:disabled) {
  background: var(--accent-strong);
}

.wall-labels-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 5;
}

.wall-label-btn {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  padding: 3px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(29, 23, 34, 0.94);
  color: var(--text);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  box-shadow: 0 2px 6px rgba(20, 16, 23, 0.12);
  cursor: pointer;
}

.wall-label-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--surface);
}

.wall-label-btn-invalid {
  border-color: #dc2626;
  background: var(--danger-bg);
  color: var(--danger);
}

.wall-label-btn-invalid:hover {
  border-color: #b91c1c;
  color: #991b1b;
  background: var(--danger-bg);
}

.wall-length-form {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border: 2px solid var(--accent);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: 0 4px 14px rgba(157, 116, 196, 0.2);
}

.wall-length-input {
  width: 72px;
  border: none;
  outline: none;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text);
  background: transparent;
}

.wall-length-unit {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-2);
}

.editor-link {
  padding: 6px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  color: var(--text-2);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  background: var(--surface);
}

.editor-link:hover {
  background: var(--surface-2);
}

.editor-btn {
  padding: 7px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.editor-btn:hover:not(:disabled) {
  background: var(--surface-2);
}

.editor-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.editor-btn-primary {
  border-color: var(--accent);
  background: var(--accent-strong);
  color: #ffffff;
}

.editor-btn-primary:hover:not(:disabled) {
  background: var(--accent-strong);
}

.editor-btn-danger {
  border-color: #fecaca;
  background: var(--danger-bg);
  color: var(--danger);
}

.editor-btn-danger:hover:not(:disabled) {
  background: var(--danger-bg);
}

.editor-btn-save {
  border-color: #16a34a;
  background: #16a34a;
  color: #ffffff;
}

.editor-btn-save:hover:not(:disabled) {
  background: #15803d;
}

.editor-feedback-wrap {
  position: fixed;
  top: 76px;
  left: 16px;
  z-index: 9;
  display: flex;
  flex-direction: column;
  gap: 6px;
  pointer-events: none;
}

.editor-error-banner {
  padding: 8px 12px;
  border: 1px solid #fca5a5;
  border-radius: 10px;
  background: var(--danger-bg);
  color: var(--danger);
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(185, 28, 28, 0.12);
}

.editor-success-banner {
  padding: 8px 12px;
  border: 1px solid #86efac;
  border-radius: 10px;
  background: var(--ok-bg);
  color: var(--ok);
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(22, 101, 52, 0.12);
}

.editor-info-banner {
  padding: 8px 12px;
  border: 1px solid var(--accent);
  border-radius: 10px;
  background: var(--accent-bg);
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 600;
}

.editor-text-input {
  width: 150px;
  padding: 6px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.editor-text-input:focus {
  outline: 2px solid var(--accent);
  border-color: var(--accent);
}

.editor-floor-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text-2);
  font-size: 0.8rem;
  font-weight: 600;
}

.editor-floor-input {
  width: 48px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 700;
}

.rooms-page {
  min-height: 100vh;
  padding: 32px 24px;
  background: var(--bg);
  color: var(--text);
  box-sizing: border-box;
}

.rooms-container {
  max-width: 980px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rooms-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-strong);
}

.rooms-header h1 {
  margin: 0 0 6px;
}

.rooms-subtitle {
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.rooms-header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.rooms-empty,
.rooms-empty-card {
  padding: 32px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: var(--surface);
  text-align: center;
  color: var(--text-2);
}

.rooms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.room-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: var(--surface);
}

.room-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.room-card-title {
  margin: 0 0 4px;
  font-size: 1.1rem;
  color: var(--text);
}

.room-card-meta {
  font-size: 0.82rem;
  color: var(--muted);
}

.room-status-badge {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.16);
  color: #6ee7b7;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.room-card-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 0;
  padding: 10px 0;
  border-top: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
}

.room-card-stats div {
  display: block;
  padding: 0;
  border: none;
}

.room-card-stats dt {
  font-size: 0.75rem;
  color: var(--muted);
  margin-bottom: 2px;
}

.room-card-stats dd {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
}

.room-card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.room-card-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.editor-link-3d {
  border-color: var(--accent);
  background: var(--accent-bg);
  color: var(--accent);
}

.editor-link-3d:hover {
  background: var(--accent-strong);
}

.editor-canvas-wrap {
  width: 100%;
  height: 100%;
}

.amenity-palette {
  position: fixed;
  top: 118px;
  left: 16px;
  z-index: 8;
  width: 204px;
  max-height: calc(100vh - 205px);
  overflow-y: auto;
  padding: 10px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(29, 23, 34, 0.94);
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 16px rgba(20, 16, 23, 0.08);
  color: var(--text);
}

.palette-heading {
  margin-bottom: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-2);
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.palette-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 7px 4px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  cursor: grab;
  user-select: none;
  text-align: center;
}

.palette-item:hover {
  border-color: var(--accent);
  background: var(--accent-bg);
}

.palette-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 2px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  font-size: 0.95rem;
}

.palette-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text);
  line-height: 1.15;
}

.amenity-inspector {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.inspector-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text);
}

.inspector-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-2);
}

.inspector-field select,
.wall-type-select {
  padding: 5px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 600;
}

.inspector-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-2);
}

.inspector-btn-group {
  display: flex;
  gap: 6px;
}

.wall-legend {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 8;
  padding: 8px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: rgba(29, 23, 34, 0.94);
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 12px rgba(20, 16, 23, 0.08);
  color: var(--text);
}

.legend-title {
  margin-bottom: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--text-2);
}

.legend-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text);
}

.legend-swatch,
.wall-label-dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.wall-label-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.wall-type-popover {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border: 2px solid var(--accent);
  border-radius: 10px;
  background: var(--surface);
  box-shadow: 0 6px 18px rgba(20, 16, 23, 0.16);
}

.wall-popover-close {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0 4px;
}

.wall-popover-close:hover {
  color: var(--text);
}

.room-3d-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--bg);
}

.room-3d-state {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 24px;
  color: var(--text);
  box-sizing: border-box;
}

.room-3d-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(20, 16, 23, 0.9);
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.room-3d-label.is-selected {
  border-color: var(--accent);
  background: var(--accent-strong);
}

.room-3d-selected-tag {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.22);
  font-size: 0.68rem;
}

.room-3d-inspector {
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 9;
  min-width: 240px;
  max-width: 320px;
  padding: 12px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(29, 23, 34, 0.94);
  backdrop-filter: blur(8px);
  color: var(--text);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
}

.room-3d-inspector .inspector-title {
  color: var(--text);
  font-size: 0.95rem;
  margin-bottom: 4px;
}

.room-3d-meta {
  font-size: 0.8rem;
  color: var(--text-2);
  margin-bottom: 3px;
}

.room-3d-amenities {
  margin: 8px 0 0;
  padding-left: 16px;
  font-size: 0.78rem;
  color: var(--text);
}

.room-3d-status-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  color: var(--text);
  font-size: 0.75rem;
}

.room-3d-legend {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 8;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  max-width: 560px;
  padding: 8px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: rgba(29, 23, 34, 0.9);
  backdrop-filter: blur(8px);
}

.room-3d-legend-item {
  color: var(--text);
}

.toast-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 340px;
}

.toast-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.toast-success {
  border: 1px solid #86efac;
  background: var(--ok-bg);
  color: var(--ok);
}

.toast-error {
  border: 1px solid #fca5a5;
  background: var(--danger-bg);
  color: var(--danger);
}

.toast-info {
  border: 1px solid var(--accent);
  background: var(--accent-bg);
  color: #1e40af;
}

.toast-close {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0 4px;
}

.reconnecting-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 8px 16px;
  background: #d97706;
  color: #ffffff;
  text-align: center;
  font-size: 0.86rem;
  font-weight: 700;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
}

.auth-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 600;
}

.auth-role-badge {
  padding: 2px 6px;
  border-radius: 999px;
  background: #dbeafe;
  color: var(--accent);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
}

.auth-logout-btn {
  border: none;
  background: transparent;
  color: var(--danger);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
  padding: 2px 4px;
}

.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--bg);
  box-sizing: border-box;
}

.login-card {
  width: 100%;
  max-width: 460px;
  padding: 26px;
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  background: var(--surface);
  color: var(--text);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.login-header h1 {
  margin: 0;
  font-size: 1.5rem;
}

.login-current {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
  font-size: 0.85rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.login-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-2);
}

.login-field input {
  padding: 9px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  font-size: 0.92rem;
}

.login-submit {
  border: none;
  cursor: pointer;
  text-align: center;
}

.demo-accounts {
  padding-top: 12px;
  border-top: 1px solid var(--line-strong);
}

.demo-title {
  margin-bottom: 8px;
  font-size: 0.8rem;
  color: var(--muted);
  font-weight: 600;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.demo-role-btn {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 8px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.demo-role-btn:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--surface);
}

.demo-role-name {
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: capitalize;
  color: var(--accent);
}

.demo-role-email {
  font-size: 0.72rem;
  color: var(--muted);
}

.login-footer-links {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding-top: 8px;
  border-top: 1px solid var(--line-strong);
  font-size: 0.85rem;
}

.login-footer-links a {
  color: var(--accent);
  text-decoration: none;
}

.login-footer-links a:hover {
  text-decoration: underline;
}

.room-status-badge {
  border: 1px solid var(--line-strong);
  background: rgba(20, 16, 23, 0.7);
}

.room-status-control {
  display: flex;
  flex-direction: column;
}

.room-status-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--text-2);
  font-weight: 600;
}

.room-status-label select {
  padding: 5px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  font-size: 0.82rem;
  font-weight: 600;
}

.app-nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.app-nav-links.is-dark .editor-link {
  border-color: var(--line-strong);
  background: var(--surface);
  color: var(--text-2);
}

.app-nav-links.is-dark .editor-link:hover {
  background: var(--surface);
  color: #ffffff;
}

.app-nav-links .editor-link.is-nav-active {
  border-color: var(--accent);
  background: var(--accent-strong);
  color: #ffffff;
}

.scale-banner {
  pointer-events: auto;
}

.scale-form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.scale-input {
  padding: 4px 6px;
  border: 1px solid var(--accent);
  border-radius: 6px;
  background: var(--surface);
}

.room-3d-overlay-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

@keyframes pulse-critical {
  0%,
  100% {
    box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.9), 0 0 12px rgba(220, 38, 38, 0.9);
  }
  50% {
    box-shadow: 0 0 0 5px rgba(220, 38, 38, 0.25), 0 0 4px rgba(220, 38, 38, 0.35);
  }
}

.issue-warning-ring {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 4px 7px;
  border: 3px solid #eab308;
  border-radius: 999px;
  background: rgba(20, 16, 23, 0.92);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.issue-warning-ring.is-critical {
  animation: pulse-critical 1s infinite ease-in-out;
}

.issue-symbol-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
}

.issue-symbol-btn:hover {
  background: var(--surface-3);
  transform: scale(1.08);
}

.report-drawer {
  position: fixed;
  top: 84px;
  right: 16px;
  z-index: 20;
  width: min(340px, calc(100vw - 32px));
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.report-drawer h3 {
  margin: 0;
  font-size: 1rem;
}

.page-shell {
  min-height: 100vh;
  padding: 28px 20px;
  background: var(--bg);
  color: var(--text);
  box-sizing: border-box;
}

.page-container {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-strong);
}

.page-header h1 {
  margin: 0 0 4px;
}

.page-subtitle {
  margin: 0;
  color: var(--muted);
  font-size: 0.92rem;
}

.header-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.panel-card {
  padding: 18px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  background: var(--surface);
  color: var(--text);
}

.panel-card h2 {
  margin: 0 0 12px;
  font-size: 1.08rem;
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-fields-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-2);
}

.form-field input,
.form-field select {
  padding: 8px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  font-size: 0.88rem;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.form-actions button,
.status-nav-link {
  border: none;
  cursor: pointer;
}

.table-wrap {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.data-table th,
.data-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid var(--line-strong);
}

.data-table th {
  color: var(--muted);
  font-size: 0.78rem;
  text-transform: uppercase;
}

.is-inactive-row {
  opacity: 0.55;
}

.table-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.sev-pill {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
}

.sev-low {
  background: rgba(234, 179, 8, 0.2);
  color: #fde047;
}

.sev-medium {
  background: rgba(249, 115, 22, 0.2);
  color: #fdba74;
}

.sev-high {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
}

.sev-critical {
  background: rgba(220, 38, 38, 0.35);
  color: #fecaca;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tasks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
}

.task-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.task-badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--muted);
}

.task-note {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text);
}

.task-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
}

.access-code-callout {
  padding: 10px 14px;
  border: 1px solid var(--accent);
  border-radius: 10px;
  background: rgba(196, 163, 224, 0.14);
  font-size: 0.9rem;
}

.access-code-pill {
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--bg);
  border: 1px solid var(--line-strong);
  color: var(--accent);
  font-weight: 700;
  letter-spacing: 0.1em;
}

.stay-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: var(--bg);
}

.stay-card-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.guest-page {
  min-height: 100vh;
  padding: 16px;
  background: var(--bg);
  color: var(--text);
  box-sizing: border-box;
}

.guest-shell {
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.guest-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.guest-header h1 {
  margin: 0 0 2px;
  font-size: 1.35rem;
}

.guest-canvas-box {
  width: 100%;
  height: 280px;
  border: 1px solid var(--line-strong);
  border-radius: 14px;
  overflow: hidden;
  background: var(--bg);
}

.guest-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.guest-quick-btns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.guest-request-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.guest-request-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
}

.metric-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-top: 3px solid var(--accent);
  border-radius: 10px;
  background: var(--bg);
}

.metric-label {
  font-size: 0.8rem;
  color: var(--text-2);
}

.metric-value {
  font-size: 1.45rem;
  color: var(--text);
}

.resolution-kpi {
  margin-top: 14px;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.88rem;
}

.dashboard-split {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}

.activity-feed {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 360px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.activity-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
  font-size: 0.84rem;
}

.activity-msg {
  color: var(--text);
}

.activity-time {
  color: var(--muted);
  font-size: 0.76rem;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .page-shell {
    padding: 16px 12px;
  }

  .editor-toolbar {
    top: 8px;
    left: 8px;
    right: 8px;
    padding: 8px 10px;
  }

  .amenity-palette {
    width: 156px;
    top: 165px;
    left: 8px;
  }

  .wall-legend {
    left: 8px;
    right: 8px;
    bottom: 8px;
  }

  .room-3d-legend {
    display: none;
  }

  .room-3d-inspector {
    left: 8px;
    right: 8px;
    bottom: 8px;
    max-width: none;
  }

  .tasks-grid,
  .rooms-grid,
  .dashboard-split {
    grid-template-columns: 1fr;
  }

  .guest-quick-btns {
    grid-template-columns: 1fr;
  }

  .stay-card {
    flex-direction: column;
    align-items: flex-start;
  }
}

.import-pages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.import-page-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
}

.import-thumb {
  width: 100%;
  height: 140px;
  object-fit: contain;
  border-radius: 6px;
  background: #ffffff;
}

.import-page-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.import-page-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.import-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-2);
}

.import-review-split {
  display: grid;
  grid-template-columns: minmax(280px, 1fr) minmax(300px, 1fr);
  gap: 16px;
  align-items: start;
}

.import-preview-wrap {
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: #ffffff;
  overflow: hidden;
}

.import-preview-svg {
  display: block;
  width: 100%;
  height: auto;
}

.import-regions-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 540px;
  overflow-y: auto;
}

.import-region-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
}

.import-region-row.is-uncertain {
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.08);
}

.import-region-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.map-editor-shell {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

.map-editor-shell .editor-toolbar {
  position: static;
  margin: 10px 12px 0;
}

.map-editor-body {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 10px;
  padding: 10px 12px 12px;
  box-sizing: border-box;
}

.map-canvas-pane {
  position: relative;
  flex: 1;
  min-width: 0;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  overflow: hidden;
  background: #f8fafc;
}

.map-floating-banner {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 15;
  padding: 8px 12px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: rgba(29, 23, 34, 0.96);
  color: var(--accent);
  font-size: 0.84rem;
  font-weight: 600;
}

.map-3d-preview-pane {
  position: relative;
  flex: 0.85;
  min-width: 280px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg);
}

.map-preview-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 10;
  padding: 4px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(20, 16, 23, 0.88);
  color: var(--text);
  font-size: 0.78rem;
  font-weight: 700;
}

.map-inspector-pane {
  width: 270px;
  flex-shrink: 0;
  padding: 14px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: var(--surface);
  color: var(--text);
  overflow-y: auto;
}

.map-inspector-pane h3 {
  margin: 0 0 10px;
  font-size: 1rem;
}

.inspector-tickets-head {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line-strong);
  font-size: 0.82rem;
  font-weight: 700;
  color: #fca5a5;
}

.room-3d-ticket-list {
  list-style: none;
  margin: 6px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.room-3d-ticket-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border: 1px solid #7f1d1d;
  border-radius: 8px;
  background: rgba(127, 29, 29, 0.28);
  font-size: 0.8rem;
}

.live-timer-pill {
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  font-weight: 700;
}

@media (max-width: 900px) {
  .import-review-split {
    grid-template-columns: 1fr;
  }

  .map-editor-body {
    flex-direction: column;
  }

  .map-inspector-pane {
    width: auto;
  }
}

.kitchen-dishes-box,
.kitchen-queue-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line-strong);
}

.kitchen-dishes-box h3,
.kitchen-queue-group h3 {
  margin: 0;
  font-size: 0.96rem;
}

.kitchen-dish-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kitchen-dish-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--bg);
}

.diet-badge {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
}

.diet-badge.is-veg {
  background: rgba(34, 197, 94, 0.2);
  color: #86efac;
}

.diet-badge.is-nonveg {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
}

.dining-status-pill {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  background: var(--surface-3);
  color: var(--text);
}

.dining-status-pill.st-pending {
  background: rgba(234, 179, 8, 0.2);
  color: #fde047;
}

.dining-status-pill.st-suggested {
  background: rgba(249, 115, 22, 0.22);
  color: #fdba74;
}

.dining-status-pill.st-confirmed {
  background: rgba(196, 163, 224, 0.22);
  color: var(--accent);
}

.dining-status-pill.st-preparing {
  background: rgba(196, 163, 224, 0.22);
  color: var(--accent);
}

.dining-status-pill.st-ready {
  background: rgba(34, 197, 94, 0.25);
  color: #86efac;
}

.dining-status-pill.st-served {
  background: rgba(140, 128, 150, 0.25);
  color: var(--text-2);
}

.dining-status-pill.st-declined {
  background: rgba(239, 68, 68, 0.22);
  color: #fca5a5;
}

.kitchen-inline-action {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.kitchen-inline-action input,
.kitchen-inline-action select {
  padding: 5px 8px;
  border: 1px solid var(--line-strong);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text);
  font-size: 0.82rem;
}

.custom-empty-callout {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  border: 1px dashed var(--accent);
  border-radius: 10px;
  background: rgba(157, 116, 196, 0.1);
}

.preorder-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--bg);
}

.suggested-time-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid #f59e0b;
  border-radius: 8px;
  background: rgba(245, 158, 11, 0.14);
  font-size: 0.84rem;
}


/* ===== 3-PANEL ROLE ARCHITECTURE & LUXURY HOSPITALITY UI ===== */
.portal-shell {
  min-height: 100vh;
  display: flex;
  background: radial-gradient(circle at top right, var(--surface) 0%, var(--bg-deep) 65%);
  color: var(--text);
}

.portal-guest {
  flex-direction: column;
}

.portal-kicker {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.portal-subtitle {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.muted-text {
  color: var(--muted);
  font-size: 0.85rem;
}

.block-muted {
  display: block;
  color: var(--muted);
  font-size: 0.78rem;
}

.glass-card {
  background: rgba(29, 23, 34, 0.78);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(168, 158, 177, 0.18);
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 12px 32px rgba(10, 7, 12, 0.35);
}

/* Guest Portal */
.guest-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  background: rgba(20, 16, 23, 0.9);
  border-bottom: 1px solid rgba(168, 158, 177, 0.16);
  position: sticky;
  top: 0;
  z-index: 30;
}

.guest-brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.guest-nav-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 10px 20px;
  background: rgba(20, 16, 23, 0.7);
  border-bottom: 1px solid rgba(168, 158, 177, 0.12);
}

.guest-nav-pill {
  white-space: nowrap;
  padding: 8px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: var(--text-2);
  background: rgba(58, 47, 67, 0.4);
  font-size: 0.88rem;
  font-weight: 600;
  transition: background 0.15s ease, color 0.15s ease;
}

.guest-nav-pill.is-active {
  background: var(--accent-strong);
  color: #ffffff;
}

main.guest-main {
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
  border: none;
  background: transparent;
}

.portal-page-head h1 {
  margin: 0;
  font-size: 1.6rem;
}

.portal-page-head {
  margin-bottom: 18px;
}

.guest-hero-grid,
.guest-two-col,
.two-col-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

.guest-summary-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.guest-kpi-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.guest-kpi-box {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border-radius: 12px;
  background: rgba(20, 16, 23, 0.65);
  border: 1px solid rgba(168, 158, 177, 0.16);
  text-decoration: none;
  color: inherit;
}

.guest-kpi-box strong {
  font-size: 1.4rem;
  color: var(--accent);
}

.guest-kpi-box span {
  font-size: 0.78rem;
  color: var(--muted);
}

.guest-3d-box {
  height: 240px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-deep);
}

.guest-form-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 680px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-weight: 600;
  font-size: 0.92rem;
}

.chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.choice-chip {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(168, 158, 177, 0.25);
  background: rgba(20, 16, 23, 0.6);
  color: var(--text);
  cursor: pointer;
  font-weight: 500;
}

.choice-chip.is-selected {
  background: var(--accent-strong);
  border-color: var(--accent);
  color: #ffffff;
}

.guest-upload-preview {
  max-width: 240px;
  border-radius: 10px;
  border: 1px solid rgba(168, 158, 177, 0.25);
}

/* Admin & Super Admin Sidebar Shell */
.portal-sidebar {
  width: 256px;
  flex-shrink: 0;
  background: rgba(16, 12, 19, 0.94);
  border-right: 1px solid rgba(168, 158, 177, 0.14);
  display: flex;
  flex-direction: column;
  padding: 18px 14px;
  gap: 14px;
}

.sidebar-brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(168, 158, 177, 0.14);
}

.role-chip {
  display: inline-block;
  align-self: flex-start;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  background: rgba(196, 163, 224, 0.16);
  color: var(--accent);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  overflow-y: auto;
}

.sidebar-link {
  padding: 9px 12px;
  border-radius: 10px;
  text-decoration: none;
  color: var(--text-2);
  font-size: 0.88rem;
  font-weight: 500;
  transition: background 0.15s ease, color 0.15s ease;
}

.sidebar-link:hover {
  background: rgba(58, 47, 67, 0.45);
}

.sidebar-link.is-active {
  background: linear-gradient(135deg, rgba(196, 163, 224, 0.25), rgba(157, 116, 196, 0.28));
  color: #ffffff;
  border: 1px solid rgba(196, 163, 224, 0.35);
}

.sidebar-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(168, 158, 177, 0.14);
}

.sidebar-user {
  display: flex;
  flex-direction: column;
  font-size: 0.82rem;
}

.sidebar-user small {
  color: var(--muted);
}

.btn-switch-portal {
  text-align: center;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(245, 158, 11, 0.16);
  color: #fbbf24;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 600;
}

.btn-logout-full {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(248, 113, 113, 0.35);
  background: rgba(239, 68, 68, 0.12);
  color: #fca5a5;
  cursor: pointer;
  font-weight: 600;
}

.portal-workspace {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.workspace-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(168, 158, 177, 0.12);
  background: rgba(20, 16, 23, 0.55);
}

.workspace-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.workspace-title-row h1 {
  margin: 0;
  font-size: 1.4rem;
}

.workspace-content {
  padding: 20px 24px;
  flex: 1;
}

.btn-mobile-menu {
  display: none;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid rgba(168, 158, 177, 0.25);
  background: transparent;
  color: var(--text);
  cursor: pointer;
}

@media (max-width: 900px) {
  .btn-mobile-menu {
    display: inline-block;
  }
  .portal-sidebar {
    position: fixed;
    left: -280px;
    top: 0;
    bottom: 0;
    z-index: 50;
    transition: left 0.2s ease;
  }
  .portal-sidebar.is-open {
    left: 0;
  }
}

/* Shared Buttons, KPIs, Tables, Kanban & Modals */
.btn-primary-lg,
.btn-primary-sm,
.btn-ghost-sm,
.btn-danger-sm {
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
}

.btn-primary-lg {
  padding: 12px 20px;
  background: var(--accent-strong);
  color: #ffffff;
}

.btn-primary-sm {
  padding: 7px 12px;
  font-size: 0.84rem;
  background: var(--accent-strong);
  color: #ffffff;
}

.btn-ghost-sm {
  padding: 7px 12px;
  font-size: 0.84rem;
  background: rgba(58, 47, 67, 0.5);
  color: var(--text);
  border: 1px solid rgba(168, 158, 177, 0.2);
}

.btn-danger-sm {
  padding: 7px 12px;
  font-size: 0.84rem;
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.4);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.kpi-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-label {
  font-size: 0.78rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.kpi-value {
  font-size: 1.6rem;
  color: var(--text);
}

.card-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.card-header-row h2,
.card-header-row h3 {
  margin: 0;
}

.row-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.clean-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.clean-list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(20, 16, 23, 0.55);
  border: 1px solid rgba(168, 158, 177, 0.12);
}

.card-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filter-bar,
.inline-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.filter-bar input,
.filter-bar select,
.inline-form input,
.inline-form select,
.guest-form-card textarea,
.modal-form-grid textarea {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(168, 158, 177, 0.25);
  background: rgba(20, 16, 23, 0.85);
  color: var(--text);
}

.table-wrap {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.data-table th,
.data-table td {
  padding: 10px 8px;
  text-align: left;
  border-bottom: 1px solid rgba(168, 158, 177, 0.14);
}

.data-table th {
  color: var(--muted);
  font-size: 0.78rem;
  text-transform: uppercase;
}

.segmented-toggle {
  display: inline-flex;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(168, 158, 177, 0.25);
}

.segmented-toggle button {
  padding: 7px 12px;
  border: none;
  background: rgba(20, 16, 23, 0.7);
  color: var(--text-2);
  cursor: pointer;
  font-weight: 600;
}

.segmented-toggle button.is-active {
  background: var(--accent-strong);
  color: #ffffff;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.kanban-col-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.kanban-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kanban-card {
  padding: 10px;
  border-radius: 10px;
  background: rgba(20, 16, 23, 0.7);
  border: 1px solid rgba(168, 158, 177, 0.16);
  cursor: pointer;
}

.staff-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 12px;
}

.staff-card {
  padding: 12px;
  border-radius: 12px;
  background: rgba(20, 16, 23, 0.65);
  border: 1px solid rgba(168, 158, 177, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.staff-metrics {
  display: flex;
  justify-content: space-between;
  font-size: 0.84rem;
}

.inline-select {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
}

.bar-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  margin-bottom: 4px;
}

.bar-track {
  height: 8px;
  border-radius: 999px;
  background: rgba(20, 16, 23, 0.85);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-strong), #22c55e);
}

.split-mini-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.perm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
}

.perm-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 7, 12, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 60;
}

.modal-card {
  width: 100%;
  max-width: 620px;
  max-height: 85vh;
  overflow-y: auto;
}

.modal-form-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 12px 0;
}

.modal-form-grid label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.84rem;
}

.amenity-status-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 10px;
}

.amenity-status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
}

.login-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 14px;
}

.login-tab {
  padding: 9px;
  border-radius: 8px;
  border: 1px solid rgba(168, 158, 177, 0.2);
  background: rgba(20, 16, 23, 0.6);
  color: var(--text-2);
  cursor: pointer;
  font-weight: 600;
}

.login-tab.is-active {
  background: var(--accent-strong);
  color: #ffffff;
  border-color: var(--accent);
}

.pill {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: capitalize;
  background: rgba(168, 158, 177, 0.2);
}

.pill-resolved,
.pill-ready,
.pill-served {
  background: rgba(34, 197, 94, 0.2);
  color: #86efac;
}

.pill-open,
.pill-pending,
.pill-critical,
.pill-maintenance,
.pill-declined {
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
}

.pill-assigned,
.pill-accepted,
.pill-on_the_way,
.pill-in_progress,
.pill-preparing,
.pill-confirmed {
  background: rgba(196, 163, 224, 0.2);
  color: var(--accent);
}

.ticket-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  color: var(--accent);
}

.ticket-error {
  color: #fca5a5;
  font-size: 0.85rem;
}

.skeleton-card,
.empty-state {
  padding: 18px;
  color: var(--muted);
  text-align: center;
}

/* ---- Shell refresh (matches the guest app). Overrides earlier rules on purpose. ---- */
.portal-shell {
  background: var(--bg);
}
.portal-sidebar {
  width: 248px;
  background: var(--bg-deep);
  border-right: 1px solid var(--line);
  padding: 20px 14px;
}
.sidebar-brand {
  flex-direction: row;
  align-items: center;
  gap: 10px;
  padding: 0 6px 16px;
  border-bottom: 1px solid var(--line);
}
.sidebar-brand div {
  display: grid;
  line-height: 1.25;
}
.sidebar-brand small {
  color: var(--muted);
  font-size: 0.78rem;
}
.brand-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--accent-bg);
  color: var(--accent);
}
.sidebar-nav {
  gap: 2px;
}
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid transparent;
  color: var(--muted);
  font-size: 0.9rem;
}
.sidebar-link svg {
  flex-shrink: 0;
  opacity: 0.85;
}
.sidebar-link:hover {
  background: var(--surface);
  color: var(--text);
}
.sidebar-link.is-active {
  background: rgba(196, 163, 224, 0.16);
  border-color: rgba(196, 163, 224, 0.28);
  color: var(--text);
}
.sidebar-link.is-active svg {
  color: var(--accent);
  opacity: 1;
}
.btn-switch-portal {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 6px 0;
  border-top: 1px solid var(--line);
}
.sidebar-user > div {
  display: grid;
  flex: 1;
  min-width: 0;
  line-height: 1.3;
}
.sidebar-user small {
  color: var(--muted);
  text-transform: capitalize;
}
.user-avatar {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--accent-bg);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 800;
}
.btn-logout-icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: var(--muted);
  cursor: pointer;
}
.btn-logout-icon:hover {
  background: var(--danger-bg);
  color: var(--danger);
}
.workspace-topbar {
  background: transparent;
  border-bottom: 1px solid var(--line);
}
.workspace-topbar h1 {
  letter-spacing: -0.02em;
}
.metric-card {
  border-color: var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}
.metric-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sidebar-user {
  flex-direction: row;
}
.kpi-label,
.data-table th {
  text-transform: none;
  letter-spacing: 0;
}
/* Inside the portal, floating tool panels anchor to the content area, not the browser window. */
.workspace-content {
  position: relative;
}
.workspace-content :is(.editor-toolbar, .editor-feedback-wrap, .amenity-palette, .wall-legend, .room-3d-inspector, .room-3d-legend) {
  position: absolute;
}
.workspace-content .room-3d-page {
  width: 100%;
  height: calc(100vh - 130px);
  border-radius: var(--radius);
  border: 1px solid var(--line);
}
.room-status-badge {
  text-transform: none;
  white-space: nowrap;
}
.btn-switch-portal {
  border: 1px solid var(--line-strong);
  background: var(--surface);
  color: var(--text-2);
}
.btn-switch-portal:hover {
  color: var(--text);
  border-color: var(--accent);
}
button,
input,
select,
textarea {
  font-family: inherit;
}
.workspace-content .room-editor {
  width: 100%;
  height: calc(100vh - 130px);
  overflow: hidden;
  border-radius: var(--radius);
}
.workspace-content .room-editor .editor-toolbar {
  max-width: calc(100% - 32px);
}

```

## admin.css
`client/src/admin.css`
CSS
```css
.portal-admin {
  --bg: #0b0f10;
  --bg-deep: #080c0d;
  --surface: #191e20;
  --surface-2: #23292b;
  --surface-3: #303738;
  --line: #ffffff12;
  --line-strong: #ffffff21;
  --text: #f4f7f6;
  --text-2: #d5dedd;
  --muted: #a1acae;
  --accent: #60efc1;
  --accent-strong: #11785e;
  --accent-bg: #58e9bf1c;
  --ok: var(--accent);
  --gutter: clamp(16px, 3vw, 60px);
  flex-direction: column;
  color: var(--text);
}
.portal-admin .workspace-content { padding: 22px var(--gutter); min-width: 0; }
.portal-admin .workspace-content:has(.hotel-map) { padding-top: 0; }
.portal-admin .workspace-topbar { padding-inline: var(--gutter); }
.portal-admin .sidebar-link.is-active, .portal-admin .segmented-toggle .is-active { background: var(--accent-bg); color: var(--accent); }
.portal-admin :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.admin-bar, .admin-bar *, .hotel-map *, .admin-metrics * { box-sizing: border-box; }
.admin-bar, .admin-bar nav, .admin-bar a, .admin-bar button {
  display: flex; align-items: center; gap: 8px; color: var(--text-2); text-decoration: none;
}
.admin-bar {
  position: relative; z-index: 12; justify-content: space-between; padding: 0 var(--gutter);
  height: 80px; border-bottom: 1px solid var(--line); background: var(--bg);
}
.admin-bar .admin-brand { font-weight: 750; color: white; letter-spacing: -.05em; font-size: 20px; }
.admin-brand svg { color: var(--accent); }
.admin-bar button, .hotel-map button { background: none; border: none; padding: 0; cursor: pointer; color: inherit; }
.admin-bar nav { border: 1px solid var(--line); padding: 4px; border-radius: 40px; background: #161a1c; gap: 1px; }
.admin-bar nav a, .admin-popover :is(button,a) { padding: 10px clamp(10px,1vw,21px); font-weight: 600; font-size: 13px; color: var(--muted); border-radius: 24px; }
.admin-bar nav a:hover, .admin-popover :is(button,a):hover { background: #ffffff0c; color: white; }
.admin-bar nav a.active { background: #f2f7f5; color: #101615; }
.admin-account span { display: grid; place-items: center; width: 37px; height: 37px; border-radius: 50%; font-size: 13px; font-weight: 750; background: #23473e; color: #99fada; }
.admin-bar .admin-menu { display: none; }
.admin-popover { position: absolute; right: var(--gutter); top: 90%; background: var(--surface); border: 1px solid var(--line-strong); border-radius: 16px; box-shadow: 0 14px 42px #0008; padding: 14px; min-width: 200px; display: grid; font-size: 14px; }
.admin-popover small { color: var(--muted); text-transform: capitalize; margin-bottom: 10px; }
@media (max-width: 1200px) {
  .admin-bar nav a svg { display: none; }
}
@media (max-width: 960px) {
  .admin-bar { height: 66px; }
  .admin-bar .admin-menu { display: flex; }
  .admin-bar nav { display: none; position: absolute; top: 95%; left: var(--gutter); width: 220px; padding: 10px; box-shadow: 0 18px 54px #0009; border-radius: 16px; }
  .admin-bar nav.open { display: grid; }
  .admin-bar nav a svg { display: block; }
}
.portal-admin:has(.hotel-map) { background: radial-gradient(ellipse at 45% 15%,#13191a,transparent 46%),var(--bg); }
.hotel-map { display: flex; flex-direction: column; height: max(514px, calc(100svh - 318px)); }
.hotel-map.map-page { height: max(560px, calc(100svh - 106px)); }
.hotel-map.expanded { position: fixed; inset: 0; height: 100dvh; padding: 0 var(--gutter) 18px; z-index: 30; background: var(--bg); overflow-y: auto; }
body:has(.hotel-map.expanded) { overflow: hidden; }
.hotel-map.map-message { justify-content: center; align-items: center; gap: 14px; }
.hotel-map a, .hotel-map.map-message button { color: var(--accent); }
.hotel-map .map-head, .map-filters, .hotel-map label:not(.form-field), .map-head h1,
.room-panel-title, .inspect-row, .room-buttons, .room-buttons button, .map-hint, .hotel-map .map-tag {
  display: flex; align-items: center; gap: 9px;
}
.map-head { position: relative; justify-content: space-between; padding: 23px 0 10px; }
.map-head h1 { font-size: clamp(22px,2vw,30px); font-weight: 620; letter-spacing: -.045em; margin: 0; }
.map-head h1 small { font-size: 11px; color: var(--muted); font-weight: 660; letter-spacing: 0; padding: 4px 9px; border-radius: 18px; background: var(--surface); }
.map-head h1 small.online { color: var(--accent); background: var(--accent-bg); }
.map-head h1 small::before, .map-tag i, .inspect-row i { content: ""; display: inline-block; width: 7px; height: 7px; background: currentColor; border-radius: 50%; flex-shrink: 0; }
.map-head h1 small::before { margin-right: 6px; vertical-align: 1px; box-shadow: 0 0 9px currentColor; }
.map-head p { margin: 4px 0 0; color: var(--muted); font-size: 13px; }
.map-head p span { cursor: help; }
.map-filters, .map-head > button, .map-tools, .room-panel {
  background: linear-gradient(130deg,#222728ed,#171b1df5);
  border: 1px solid var(--line-strong); border-radius: 22px;
  box-shadow: 0 8px 22px #0002;
}
.map-filters { position: absolute; left: 50%; transform: translateX(-50%); gap: 0; padding: 11px 0; border-radius: 30px; }
.hotel-map label:not(.form-field) { position: relative; min-width: 0; }
.map-filters label { padding: 0 18px; }
.map-filters label + label { border-left: 1px solid var(--line-strong); }
.hotel-map label:not(.form-field) svg { pointer-events: none; color: var(--muted); flex-shrink: 0; }
.hotel-map label:not(.form-field) select {
  appearance: none; background: transparent; border: 0; color: var(--text);
  cursor: pointer; padding: 0; font-weight: 620; font-size: 13px; min-width: 0; field-sizing: content;
}
.hotel-map label:not(.form-field) select:hover { color: var(--accent); }
.hotel-map select option { color: var(--text); background: var(--surface); }
.hotel-map label:not(.form-field) select { padding-right: 21px; margin-right: -23px; z-index: 1; }
.map-head > button, .map-tools button, .room-panel-title button { width: 40px; height: 40px; display: inline-grid; place-items: center; border-radius: 100%; }
.map-body { display: flex; flex: 1; min-height: 0; align-items: center; gap: 14px; padding: 8px 0 22px; }
.glass-viewport { position: relative; flex: 1; height: 100%; min-width: 0; overflow: hidden; }
.glass-viewport canvas { width: 100%; height: 100%; display: block; cursor: grab; touch-action: none; }
.glass-viewport canvas:active { cursor: grabbing; }
.map-tools { display: grid; gap: 3px; position: absolute; left: 1px; top: 50%; transform: translateY(-50%); padding: 4px; border-radius: 32px; }
.map-tools button { width: 36px; height: 36px; color: #d8dedd; }
.map-tools button[aria-pressed="true"] { color: #111a18; background: var(--accent); }
.hotel-map button:hover:not(:disabled) { color: var(--accent); background: #34433f; }
.hotel-map button:disabled { cursor: wait; opacity: .6; }
.hotel-map .map-tag { background: #171d20ee; border: 1px solid #ffffff33; border-radius: 20px; color: #f9ffff; font-weight: 650; font-size: 12px; padding: 6px 10px; position: absolute; transform: translate(-50%,-50%); box-shadow: 0 4px 15px #0006; gap: 6px; }
.map-tag span { max-width: 96px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hotel-map .map-tag[aria-pressed="true"] { background: #102e27; border-color: var(--accent); color: #b9ffe8; }
.map-tag b { background: #fb8a76; color: #271311; padding: 0 5px; border-radius: 20px; }
.map-hint { position: absolute; bottom: 2px; left: 0; font-size: 12px; color: var(--muted); pointer-events: none; }
.room-panel { width: clamp(250px,20vw,310px); max-height: 100%; padding: 18px; overflow: auto; scrollbar-width: thin; border-radius: 19px; }
.room-panel-title, .inspect-row { justify-content: space-between; }
.room-panel-title > div { display: flex; }
.hotel-map .room-panel-title label:not(.form-field) select { font-size: 18px; font-weight: 670; letter-spacing: -.035em; text-overflow: ellipsis; }
.room-panel-title button { width: 26px; height: 26px; color: var(--muted); }
.room-panel small { font-size: 12px; color: var(--muted); }
.mini-plan { display: block; width: 100%; height: clamp(74px,11vh,135px); margin: 10px auto; }
.mini-plan g { cursor: pointer; }
.mini-plan g:hover polygon { stroke: white; stroke-width: 2; }
.inspect-row { font-size: 12px; color: var(--muted); padding: 8px 0; border-bottom: 1px solid var(--line); }
.inspect-row strong { font-weight: 570; color: var(--text); }
.hotel-map .inspect-row label:not(.form-field) select { font-size: 12px; }
.map-ticket { display: grid; gap: 4px; font-size: 13px; border-bottom: 1px solid var(--line); padding-block: 10px; overflow-wrap: anywhere; }
.map-ticket button { color: var(--accent); text-align: left; }
.room-buttons { margin-top: 15px; }
.room-buttons button { justify-content: center; background: #ffffff0c; font-size: 12px; font-weight: 650; padding: 10px 12px; border-radius: 22px; flex: 1; white-space: nowrap; }
.room-buttons button:last-child { flex: 1.5; background: var(--accent); color: #10261d; }
.hotel-map dialog { padding: 0; border: 0; border-radius: 16px; max-width: 96vw; }
.hotel-map dialog::backdrop { background: #0009; }
.hotel-map .report-drawer { position: static; margin: 0; max-height: 85dvh; overflow-y: auto; }
.hotel-map button.status-nav-link { background: var(--accent); color: #10261d; padding: 10px; }

.admin-metrics { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 16px; margin-bottom: 30px; }
.admin-metrics > * { position: relative; padding: 19px 22px; height: 190px; border: 1px solid var(--line-strong); border-radius: 20px; background: linear-gradient(125deg,#212627,#171b1d); }
.admin-metrics > *:hover { border-color: #ffffff42; }
.admin-metrics a { text-decoration: none; color: inherit; }
.admin-metrics h2, .admin-metrics footer, .admin-metrics footer span { display: flex; align-items: center; gap: 9px; }
.admin-metrics h2 { margin: 0 0 10px; font-weight: 570; font-size: 15px; letter-spacing: -.02em; }
.admin-metrics h2 svg { width: 18px; color: var(--muted); }
.admin-metrics h2 svg:last-child { margin-left: auto; }
.admin-metrics strong { font-size: 34px; font-weight: 560; letter-spacing: -.05em; margin-right: 11px; }
.admin-metrics small { font-size: 20px; color: #b9c6c5; letter-spacing: -.02em; }
.admin-metrics span, .admin-metrics footer { font-size: 12px; color: var(--muted); }
.admin-metrics footer { position: absolute; bottom: 18px; left: 22px; right: 22px; justify-content: space-between; border-top: 1px solid var(--line); padding-top: 9px; }
.admin-metrics footer a { color: #e9eeee; }
.admin-metrics footer a:hover { color: var(--accent); text-decoration: underline; }
.occupancy-bars { display: flex; gap: 3px; margin-top: 12px; height: 24px; }
.occupancy-bars i { flex: 1; background: var(--accent); border-radius: 2px; }
.staff-bar { height: 10px; background: #ffffff14; border-radius: 12px; margin-top: 20px; }
.staff-bar i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg,#225348,#64efc4); }
.ticket-ring { position: absolute; width: 30%; max-width: 115px; right: 7%; top: 55px; fill: none; stroke-width: 9; stroke-linecap: round; pointer-events: none; }
.ops-dashboard .card-header-row a { font-size: 13px; }
.portal-admin .ops-dashboard .panel-card { background: #161b1c; }
@media (max-width: 960px) {
  .admin-metrics { gap: 9px; }
  .admin-metrics > * { padding: 16px 13px; }
  .admin-metrics footer { left: 13px; right: 13px; }
  .admin-metrics strong { font-size: 28px; }
  .admin-metrics h2 { font-size: 14px; }
  .ticket-ring { top: 85px; }
  .map-filters { position: static; transform: none; }
}
@media (max-width: 760px) {
  .hotel-map, .hotel-map.map-page { height: auto; }
  .hotel-map.expanded { height: 100dvh; }
  .map-head { flex-wrap: wrap; padding-top: 16px; }
  .map-filters { order: 3; margin: 5px auto 0; }
  .map-filters label { padding-inline: 12px; }
  .map-body { flex-direction: column; flex: none; }
  .glass-viewport { width: 100%; flex: none; height: clamp(290px,45vh,440px); }
  .map-tools { top: auto; bottom: 0; left: 50%; transform: translateX(-50%); display: flex; }
  .map-hint { display: none; }
  .hotel-map .map-tag { padding: 4px 6px; font-size: 10px; }
  .room-panel { width: 100%; max-height: none; }
  .mini-plan { float: left; width: 36%; margin-right: 12px; height: 86px; }
  .room-buttons { clear: both; }
  .admin-metrics { grid-template-columns: 1fr; }
  .admin-metrics > * { height: 176px; padding-inline: 18px; }
  .ticket-ring { top: 50px; }
}
@media (min-width: 761px) and (max-height: 810px) {
  .admin-bar { height: 65px; }
  .hotel-map:not(.map-page,.expanded) { height: max(388px, calc(100svh - 255px)); }
  .hotel-map.map-page { height: max(440px, calc(100svh - 88px)); }
  .map-head { padding-block: 12px 4px; }
  .map-body { padding-block: 4px 12px; }
  .room-panel { padding: 13px 16px; }
  .mini-plan { height: 65px; margin: 7px 0; }
  .inspect-row { padding-block: 6px; }
  .room-buttons { margin-top: 10px; }
  .admin-metrics > * { height: 171px; padding-block: 14px; }
  .admin-metrics footer { bottom: 13px; }
  .admin-metrics h2 { margin-bottom: 5px; }
  .admin-metrics strong { font-size: 29px; }
}
@media (min-width: 761px) and (max-height: 640px) {
  .admin-bar { height: 58px; }
  .hotel-map:not(.map-page,.expanded) { height: max(340px, calc(100svh - 215px)); }
  .hotel-map:not(.map-page,.expanded) .map-head h1 { font-size: 22px; }
  .hotel-map:not(.map-page,.expanded) .map-hint { display: none; }
  .map-body { padding-block: 3px 8px; }
  .room-panel { padding: 10px 14px; }
  .mini-plan { height: 55px; margin: 5px 0; }
  .room-buttons button { padding: 7px; }
  .admin-metrics > * { height: 142px; padding-block: 10px; }
  .admin-metrics h2 { margin-bottom: 0; }
  .occupancy-bars { height: 16px; margin-top: 8px; }
  .staff-bar { margin-top: 12px; }
  .ticket-ring { top: 34px; max-width: 95px; }
}
@media (max-width: 600px) {
  .map-filters { flex-basis: 100%; justify-content: center; }
}

```

## operations.css
`client/src/pages/operations.css`
CSS
```css
.ops-dashboard { display: grid; gap: 1rem; min-width: 0; }
.ops-shortcuts { flex-wrap: wrap; }
.ops-dashboard .kpi-card { color: inherit; text-decoration: none; }
.ops-dashboard .kpi-card:hover .kpi-label { text-decoration: underline; }
.ops-dashboard .panel-card { min-width: 0; margin: 0; }
.ops-dashboard .table-wrap { overflow-x: auto; }
.ops-dashboard .table-wrap:focus-visible { outline-offset: 3px; }
.ops-breakdowns { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
.ops-breakdowns-wide { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ops-counts { list-style: none; padding: 0; margin: 0; }
.ops-counts li { display: flex; justify-content: space-between; gap: 0.75rem; padding: .55rem 0; border-bottom: 1px solid rgb(148 163 184 / 20%); overflow-wrap: anywhere; }
.ops-counts li span:first-child { text-transform: capitalize; }
.ops-notice { border: 1px solid rgb(245 158 11 / 45%); padding: .65rem .8rem; border-radius: .5rem; margin: 0; }
.ops-overdue { color: #fda4af; font-weight: 650; }
.ops-ticket-details { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: .65rem; margin: .85rem 0; }
.ops-ticket-details div { min-width: 0; overflow-wrap: anywhere; }
.ops-ticket-details dt { font-size: .8rem; color: var(--muted); }
.ops-ticket-details dd { margin: 0; }
.ops-order-timeline { min-width: 12rem; }
.ops-order-timeline summary { cursor: pointer; }
.ops-order-timeline ul { padding-left: 1rem; }
@media (max-width: 1100px) { .ops-breakdowns { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 680px) { .ops-breakdowns { grid-template-columns: minmax(0, 1fr); } }
.ops-ticket-dialog { width: min(720px, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem); overflow: auto; color: inherit; padding: 1.25rem; }
.ops-ticket-dialog::backdrop { background: rgb(5 12 22 / 78%); }
.ops-ticket-dialog .modal-form-grid { margin-block: 1rem; }
.kanban-cards button.kanban-card { text-align: left; color: inherit; width: 100%; }
.ops-order-focus { outline: 2px solid var(--accent); outline-offset: -2px; }
.ops-dashboard a:not(.kpi-card):not(.btn-ghost-sm), .ops-ticket-dialog a { color: var(--accent); }
.ops-dashboard td:first-child a { white-space: nowrap; }
.ops-ticket-details div { display: block; }
.ops-ticket-details dt { margin-bottom: .2rem; }
.ops-ticket-dialog select { color-scheme: dark; }
.ops-kitchen-table { overflow-x: auto; }
.ops-kitchen-table table { min-width: 790px; }

```
