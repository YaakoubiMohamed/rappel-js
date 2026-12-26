// Bundled once locally (npm run build:codemirror) into codemirror-bundle.js, which is
// committed and served as a plain static file - same pattern as generate-content.py's
// one-time output (course-content.js). The deployed site stays 100% static, no build
// step on Vercel. Regenerate this file only when upgrading CodeMirror itself.
//
// A single bundler resolving all imports together is required, not a CDN script tag:
// loading `codemirror` and `@codemirror/lang-javascript` as two separate CDN ES modules
// pulls in two different copies of their shared internals (@codemirror/state, etc.),
// and CodeMirror's instanceof-based extension system breaks across the duplicates.
import { EditorView, basicSetup } from 'codemirror';
import { javascript } from '@codemirror/lang-javascript';

window.CodeMirrorBundle = { EditorView, basicSetup, javascript };
