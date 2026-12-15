'use strict';
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(path, body, token) {
  if(window.Academy)return Academy.api(path,body,token);
  const opts = {headers:{}};
  if (token) opts.headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) {
    opts.method = 'POST';
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const response = await fetch(path,opts);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || '잠시 후 다시 시도해 주세요.');
  return result;
}
function notice(message='') { $('notice').textContent = message; }
function pill(text,kind='') {return '<span class="pill '+kind+'">'+esc(text)+'</span>';}
function ktime(str) { return str ? str.slice(11,16) : ''; }
