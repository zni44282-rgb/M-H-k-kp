/* GitHub Pages / Web Browser Bridge for KP Astrology
 * Emulates Sketchware Pro "MHKAndroid" (PDF) and "KP" (Backup/Import/GPS/Links)
 * only when running outside the Android WebView app.
 */
(function () {
  'use strict';

  function notify(msg) {
    if (typeof window.mhkSay === 'function') {
      window.mhkSay(msg);
      return;
    }
    var el = document.getElementById('mhkToast');
    if (el) {
      el.textContent = msg;
      el.style.display = 'block';
      clearTimeout(window.__kpWebToastTimer);
      window.__kpWebToastTimer = setTimeout(function () {
        el.style.display = 'none';
      }, 2400);
      return;
    }
    try {
      var t = document.createElement('div');
      t.textContent = msg;
      t.style.cssText =
        'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;' +
        'background:#155799;color:#fff;padding:8px 16px;border-radius:20px;font-size:14px;' +
        'box-shadow:0 4px 12px rgba(0,0,0,.28);white-space:nowrap;';
      document.body.appendChild(t);
      setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
      }, 2400);
    } catch (e) {}
  }

  function setLocMessage(msg) {
    var e = document.getElementById('kpLoc');
    if (e) e.textContent = msg;
  }

  function triggerBlobDownload(blob, filename, showFallbackPill) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    if (showFallbackPill) {
      var old = document.getElementById('mhkPdfDlFallback');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var bar = document.createElement('div');
      bar.id = 'mhkPdfDlFallback';
      bar.style.cssText =
        'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;' +
        'background:#155799;color:#fff;padding:10px 16px;border-radius:24px;font-size:13.5px;' +
        'box-shadow:0 6px 18px rgba(0,0,0,.35);display:flex;align-items:center;gap:10px;max-width:92vw;';
      var link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.textContent = '📥 ' + filename + ' သိမ်းရန် နှိပ်ပါ';
      link.style.cssText = 'color:#fff;font-weight:700;text-decoration:none;white-space:nowrap;';
      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = '✕';
      closeBtn.style.cssText =
        'background:rgba(255,255,255,.2)!important;color:#fff!important;border:0!important;' +
        'border-radius:50%!important;width:26px;height:26px;padding:0;cursor:pointer;';
      closeBtn.onclick = function () {
        if (bar.parentNode) bar.parentNode.removeChild(bar);
      };
      bar.appendChild(link);
      bar.appendChild(closeBtn);
      document.body.appendChild(bar);
      setTimeout(function () {
        if (bar.parentNode) bar.parentNode.removeChild(bar);
        URL.revokeObjectURL(url);
      }, 60000);
    } else {
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 60000);
    }
  }

  /* 1. MHKAndroid Bridge (PDF Export - 100% same begin/write/finish flow as Sketchware Pro) */
  if (!window.MHKAndroid) {
    var pdfChunks = [];
    var pdfName = '';

    window.MHKAndroid = {
      begin: function () {
        try {
          var n = 1;
          try {
            n = (+localStorage.getItem('mhk_pdf_no') || 0) + 1;
            localStorage.setItem('mhk_pdf_no', String(n));
          } catch (e) {}
          pdfName = 'mhknk' + n + '.pdf';
          pdfChunks = [];
          return pdfName;
        } catch (e) {
          return '';
        }
      },

      write: function (base64Chunk) {
        try {
          var bin = atob(base64Chunk);
          var len = bin.length;
          var bytes = new Uint8Array(len);
          for (var i = 0; i < len; i++) {
            bytes[i] = bin.charCodeAt(i);
          }
          pdfChunks.push(bytes);
          return true;
        } catch (e) {
          return false;
        }
      },

      finish: function () {
        try {
          var blob = new Blob(pdfChunks, { type: 'application/pdf' });
          pdfChunks = [];
          var name = pdfName || 'mhknk.pdf';
          setTimeout(function () {
            triggerBlobDownload(blob, name, true);
          }, 300);
          return true;
        } catch (e) {
          pdfChunks = [];
          return false;
        }
      }
    };
  }

  /* 2. KP Bridge (External links, JSON Backup/Import, GPS Location) */
  if (!window.KP) {
    var fileInput = null;
    var lastPos = null;

    window.KP = {
      open: function (url) {
        if (!url) return;
        try {
          if (/^https?:\/\//i.test(url)) {
            var w = window.open(url, '_blank', 'noopener,noreferrer');
            if (!w) window.location.href = url;
          } else {
            window.location.href = url;
          }
        } catch (e) {
          window.location.href = url;
        }
      },

      save: function (name, data) {
        try {
          var filename = name || ('KP_Astrology_Backup_' + Date.now() + '.json');
          var blob = new Blob([data], { type: 'application/json;charset=utf-8' });
          triggerBlobDownload(blob, filename, false);
          notify('Download/' + filename + ' သိမ်းပြီးပါပြီ');
        } catch (e) {
          notify('ဖိုင် မသိမ်းနိုင်ပါ');
        }
      },

      pick: function () {
        try {
          if (!fileInput) {
            fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = '.json,application/json,*/*';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
              var f = fileInput.files && fileInput.files[0];
              fileInput.value = '';
              if (!f) return;
              var reader = new FileReader();
              reader.onload = function () {
                if (typeof window.kpImported === 'function') {
                  window.kpImported(String(reader.result || ''));
                }
              };
              reader.onerror = function () {
                notify('ဖိုင်ဖတ်မရပါ');
              };
              reader.readAsText(f, 'UTF-8');
            });
            document.body.appendChild(fileInput);
          }
          fileInput.click();
        } catch (e) {
          notify('ဖိုင်ရွေးချယ်၍ မရပါ');
        }
      },

      locate: function () {
        if (lastPos && typeof window.kpLoc === 'function') {
          window.kpLoc(lastPos[0], lastPos[1]);
        }
        if (!navigator.geolocation) {
          setLocMessage('📍 ဤ Browser တွင် တည်နေရာရှာဖွေမှု မပံ့ပိုးပါ');
          return;
        }
        if (window.isSecureContext === false) {
          setLocMessage('📍 တည်နေရာ ရှာရန် HTTPS (GitHub Pages) ဖြင့် ဖွင့်ပါ');
          return;
        }
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            var la = pos.coords.latitude;
            var lo = pos.coords.longitude;
            lastPos = [la, lo];
            if (typeof window.kpLoc === 'function') {
              window.kpLoc(la, lo);
            }
          },
          function (err) {
            if (lastPos) return;
            if (err && err.code === 1) {
              setLocMessage('📍 တည်နေရာ ခွင့်ပြုချက် ပိတ်ထားပါသည် (ပြန်ရှာရန် နှိပ်ပါ)');
            } else {
              setLocMessage('📍 တည်နေရာ မရရှိနိုင်ပါ (ပြန်ရှာရန် နှိပ်ပါ)');
            }
          },
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
        );
      }
    };
  }
})();
