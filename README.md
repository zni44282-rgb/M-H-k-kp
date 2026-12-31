# KP Astrology (Protected Offline PWA for GitHub Pages)

- မူရင်း တွက်ချက်မှုနှင့် ပြသမှုဖိုင်များအားလုံးကို **100% မထိခိုက်ဘဲ** Encrypt + Compress လုပ်၍ `app.bin` တစ်ဖိုင်တည်းအဖြစ် ထည့်သွင်းထားပါသည်။
- Public GitHub Repository ပေါ်တွင် တင်ထားသော်လည်း အခြားသူများ ကုဒ်အစစ်ကို တိုက်ရိုက်ဖတ်ရှု၍ မရပါ။
- ပထမတစ်ကြိမ် ဝင်ရောက်လိုက်သည်နှင့် Service Worker (`sw.js`) မှ ဖိုင်အားလုံးကို အလိုအလျောက် Cache သိမ်းဆည်းပေးပြီး **App Install** ခလုတ်/ဘား ပေါ်လာမည်ဖြစ်ကာ Install တင်ပြီးနောက် **100% Offline** အသုံးပြုနိုင်ပါမည်။

## GitHub တွင် တင်နည်း

1. GitHub တွင် **Public Repository** အသစ်တစ်ခု ဖန်တီးပါ။
2. ဤ ZIP ဖိုင်ကို ဖြည်ပြီး အထဲရှိ ဖိုင် ၈ ဖိုင်လုံး (`index.html`, `app.bin`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`, `.nojekyll`, `README.md`) ကို Repository root ထဲသို့ Upload တင်ပါ။
   - *(ရွေးချယ်ရန်)* ဖောင့်ဖိုင်များ (`font1.ttf` မှ `font6.ttf`) ရှိပါက တစ်ပါတည်း ထည့်တင်နိုင်ပါသည်။ `sw.js` က အလိုအလျောက် Offline Cache သိမ်းပေးပါမည်။
3. Repository ၏ **Settings → Pages** သို့ သွားပါ။
4. **Source**: `Deploy from a branch` → **Branch**: `main` (`/ (root)`) ရွေးပြီး **Save** နှိပ်ပါ။
5. ၁-၂ မိနစ်အတွင်း ရရှိလာသော `https://<username>.github.io/<repo-name>/` လင့်ခ်ကို ဖုန်း Chrome / Safari ဖြင့် ဖွင့်ပါ။
   - **Android Chrome**: အောက်ခြေတွင် **"⬇️ Install"** ဘား အလိုအလျောက် ပေါ်လာမည်။ နှိပ်လိုက်သည်နှင့် Home Screen ပေါ်တွင် App အဖြစ် တင်သွားပြီး အင်တာနက်ပိတ်ထားလည်း 100% အသုံးပြုနိုင်ပါမည်။
   - **iPhone / iPad Safari**: Share (↑) → **Add to Home Screen** နှိပ်၍ Offline App အဖြစ် ထည့်သွင်းနိုင်ပါသည်။
