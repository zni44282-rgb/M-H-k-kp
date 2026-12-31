# KP Astrology (GitHub Pages Web Version v2)

Sketchware Pro Android WebView ဗားရှင်း၏ မူရင်းတွက်ချက်မှု၊ UI နှင့် PDF ထုတ်ယူမှုစနစ်အားလုံးကို **100% မထိခိုက်ဘဲ** GitHub Pages တွင် တိုက်ရိုက်တင်သုံးနိုင်ရန် ပြင်ဆင်ထားသော ဖိုင်တွဲဖြစ်ပါသည်။

## ပါဝင်သော ဖိုင်များ

- `index.html` — GitHub Pages ပင်မစာမျက်နှာ (`kp-web-bridge.js`, `mhkng-table.js`, `kp-dark-fix.css` ချိတ်ဆက်ထားသည်)
- `kp-web-bridge.js` — Android WebView `MHKAndroid` (PDF Export) နှင့် `KP` (JSON Export/Import, GPS Location, External Links) Bridge နှစ်ခုလုံးကို Browser တွင် 100% တစ်ပုံစံတည်း အလုပ်လုပ်စေသော ဖိုင်
- `kp-dark-fix.css` — Dark Mode ပြောင်းသည့်အခါ Ayanamsa Calculator အဖြေကွက်၊ About/Contact Popup၊ မဟာဘုတ်၊ KP တိုင်ထောင်နှင့် ဂြိုဟ်သွားပြက္ခဒိန်တို့တွင် စာသားမပျောက်စေရန် ပြင်ဆင်ချက် (Light Mode နှင့် မူရင်း Layout ကို မထိပါ)
- `mhkng-table.js` — `mhkng.table` ကို GitHub Pages MIME type မှန်ကန်စေရန် `.js` အဖြစ် ပြောင်းထားသော ဖိုင်
- `mhkng.js`, `kp-places.js`, `kp-cal.js`, `kp-ui.js`, `kp-ui.css`, `style20.css`, `html2canvas.min.js` — 100% မူရင်းအတိုင်း ထားရှိသော ဖိုင်များ
- `.nojekyll` — GitHub Pages တွင် static ဖိုင်များကို တိုက်ရိုက်ဖွင့်စေရန်

## GitHub Pages တွင် တင်နည်း

1. ZIP ဖိုင်ကို ဖြည်ပြီး အထဲရှိ ဖိုင်အားလုံးကို GitHub Public Repository ၏ root ထဲသို့ Upload တင်ပါ။
   - *(ရွေးချယ်ရန်)* Sketchware Pro `assets` ဖိုဒါထဲရှိ `font1.ttf` မှ `font6.ttf` ဖောင့်ဖိုင်များကိုပါ တစ်ပါတည်း ထည့်တင်နိုင်ပါသည်။
2. Repository ၏ **Settings → Pages** တွင် **Branch** ကို `main` (`/ (root)`) ရွေးပြီး **Save** နှိပ်ပါ။
3. ၁-၂ မိနစ်အတွင်း HTTPS လင့်ခ်ဖြင့် ဖုန်း/ကွန်ပျူတာ Browser မှ တိုက်ရိုက်အသုံးပြုနိုင်ပါမည်။
