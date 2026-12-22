import test from 'node:test';
import assert from 'node:assert/strict';
import { installGuard } from '../guard.ts';
globalThis.Element = class { closest(selector) {return selector === '[data-composer-field] [data-message]';} };
const target = new Element();
const doc = new EventTarget();
const cleanup = installGuard(doc);
function blocked(props) {
  const {target: ignored,...keys} = props; const e = new Event('keydown', {cancelable:true});
  Object.defineProperty(e, 'target', {value: props.target ?? target});
  let stopped = false;
  Object.assign(e, {key:'Enter',keyCode:229,isComposing:false,stopPropagation(){stopped=true;}},keys);
  doc.dispatchEvent(e);
  assert.equal(e.defaultPrevented,false);
  return stopped;
}
test('WebKit commit, then a separate send',()=>{assert.ok(blocked({}));assert.ok(!blocked({keyCode:13}));});
for(const props of [{key:'Escape'},{isComposing:true},{shiftKey:true},{ctrlKey:true},{altKey:true},{metaKey:true}]) test(JSON.stringify(props),()=>assert.ok(!blocked(props)));
test('outside composer',()=>{const el=new Element();el.closest=()=>null;assert.ok(!blocked({target:el}));});
test('unmount',()=>{cleanup();assert.ok(!blocked({}));});
