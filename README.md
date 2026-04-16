# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Progress

## csomagok:

-vite
-react router
-styled components
-react icons
-prime react. a hónap és év pickerhez
-date-fns
-supabase
-react-hot-toast
-react-query-devtools
-primeflex
-reacthook form

szinek:
https://colorffy.com/dark-theme-generator?colors=ff0000-242424 - dark
https://colorffy.com/light-theme-generator?colors=ff0000-ffffff -light

### 2025.01.23:

Létrehoztam a projectet. Telepítettem a vitet. Az egyik telepítéssel gond volt, de elvileg nem kell már külön telepíteni (e.328). Megcsináltam a mappa szerkezetet és beállítottam, hogy ne legyen kötelező használni a változókat.

## 2025.01.29:

Az elmúlt egy hétben sikerült az olalak nagy részét megcsinlnom (pages) és az applayout is készen van. Dark mód implementálva de a színek hagynak kivánni való maguk után. A darkmód provider sem tökéletes. Elkezdtem létrhozni a naptér részleget. egyelőre csak addig jutottam, hogy a hetek külön vannak szdeve külön komponensbe. a date fsn és a prime react tlepítva. A prime react csak a hónap változtató miatt lett telepítve. Sikerült az adatokat is kinyernem a abból a változtatóból. A date helper nevű fájba átkell pakolni a date függvényeket nehogy a homepage oldal legyen telepakolva.

## 2025.02.03:

A Márk segítségével sikerült kirajzolni a helyére a naptár componenst. a hónap váltóval is össze van kötve. A sytlinggal problémák vannak mert jelenleg a méret teljesen fix. Meg van csinálva az authentication is, viszont az authorization az nincs. A színekkel továbbra is probléma van és szyinte mindenhol a stylinggal is. Bejelentkezni be lehet, viszomt a kijelentkezés nem működik. A database létre let hozva, viszont semmi tábla nincs benne csak a usereket lehet eltárolni. A userek készítése kézzel lehet csak a supabase weboldalon. Egy bucket is létre lett hozva a felhasználók képeinek. Semmilyen policy nincs beállítva sehova.

## 2025.02.10:

Megcsináltam az adatbázis, bár még nincs teljesen kész. Az adatmodell kérdéses. Valószínűleg egy dolgozó adata egy hónapra egy JSOn filban lesz eltárolva. Sikerült megcsinálni hogy userId alapján tárolja jelenítse meg a poziciókat a naptárba. A badge része az adott napnak még nincs készen.
A pozicó rövidítések és a nevei egy táblában már össze van gyűjtve. lett kreálva egy próba Json aminek a segítségével fogom tárolni az adatokat. lett policy beállítva néhány táblára de nem az összesre (anélkül nem működik). Be lett fejezve a kijelnetkezés is. És a react devtools is telepítve lett. Kattinthatóak lettek a napok is bár egyelőre csak egy alert jelenik meg.

## 2025.02.24:

Csináltam egy függvényt ami majd egy alapértemezett beosztást fog generálni egy adott hónapra. A rész ahol adott honapokra lehet generálni még nincsen meg.
A két részből a felugró modalban csak a baloldali van bekötve.(megváltoztatja a state-t). a gombok nem működnek.
Készült egy függvény is ami frissíteni fogja tudni egx már készen lévő JSOn filt(a beosztások alapján)
A gombokat a modalban be kell kötni hogy rájuk kattintve el lehessen küldeni az új adatot. valószínű a componensek egymásba ágyazását is meg kell oldani mivel így egyre bonyolultabbá válik. Jó lenne lekerülni a pop drillinget.

## 2025.03.10:

A beosztásoknál a hónapok el vannak csúszva eggyel. kiolvasásnál 4 --> május, írásnál 5--> május
