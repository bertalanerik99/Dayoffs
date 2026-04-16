import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`

:root {
    font-family: Arial, Helvetica, sans-serif;

  &.dark-mode{
    --color-grey-0: #18212f;
--color-grey-50: #111827;
--color-grey-100: #1f2937;
--color-grey-200: #374151;
--color-grey-300: #4b5563;
--color-grey-400: #6b7280;
--color-grey-500: #9ca3af;
--color-grey-600: #d1d5db;
--color-grey-700: #e5e7eb;
--color-grey-800: #f3f4f6;
--color-grey-900: #f9fafb;

--color-blue-100: #075985;
--color-blue-700: #e0f2fe;
--color-green-100: #166534;
--color-green-700: #dcfce7;
--color-yellow-100: #854d0e;
--color-yellow-700: #fef9c3;
--color-silver-100: #374151;
--color-silver-700: #f3f4f6;
--color-indigo-100: #3730a3;
--color-indigo-700: #e0e7ff;
--color-emerald-100: #007a55;
--color-emerald-700: #a4f4cf;
--color-amber-100:oklch(55.5% 0.163 48.998);
--color-amber-700:#fef3c6;
--color-red-600: oklch(39.6% 0.141 25.723);
--color-red-900: oklch(70.4% 0.191 22.216);
--color-orange-100: oklch(55.3% 0.195 38.402);
--color-orange-700: oklch(95.4% 0.038 75.164);
--color-lime-100:oklch(53.2% 0.157 131.589);
--color-lime-700:oklch(96.7% 0.067 122.328);
--color-green-100: oklch(52.7% 0.154 150.069):
--color-green-700: oklch(96.2% 0.044 156.743):
--color-teal-100:  oklch(51.1% 0.096 186.391);
--color-teal-700: oklch(95.3% 0.051 180.801);
--color-cyan-100: oklch(52% 0.105 223.128);
--color-cyan-700: oklch(95.6% 0.045 203.388);
--color-rose-100:oklch(51.4% 0.222 16.935);
--color-rose-700:oklch(94.1% 0.03 12.58);
--color-slate-100:oklch(37.2% 0.044 257.287);
--color-slate-700:oklch(96.8% 0.007 247.896);

--color-red-100: #fee2e2;
--color-red-700: #b91c1c;
--color-red-800: #991b1b;

--backdrop-color: rgba(0, 0, 0, 0.3);

--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
--shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
--shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);

--image-grayscale: 10%;
--image-opacity: 90%;
    //Primary colors
    /* --Primary-a0:#ff0000;
    --Primary-a10:#ff4323;
    --Primary-a20:#ff623e;
    --Primary-a30:#ff7c59;
    --Primary-a40:#ff9473;
    --Primary-a50:#ffaa8e;
    
    //surface colors
    --Surface-a0: #242424;
    --Surface-a10:#383838;
    --Surface-a20:#4e4e4e;
    --Surface-a30:#656565;
    --Surface-a40:#7d7d7d;
    --Surface-a50:#959595;

    --Text-color:#fff;
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04); */
  }
  &, &.light-mode{
    --color-grey-0: #fff;
  --color-grey-50: #f9fafb;
  --color-grey-100: #f3f4f6;
  --color-grey-200: #e5e7eb;
  --color-grey-300: #d1d5db;
  --color-grey-400: #9ca3af;
  --color-grey-500: #6b7280;
  --color-grey-600: #4b5563;
  --color-grey-700: #374151;
  --color-grey-800: #1f2937;
  --color-grey-900: #111827;

  --color-blue-100: #e0f2fe;
  --color-blue-700: #0369a1;
  --color-green-100: #dcfce7;
  --color-green-700: #15803d;
  --color-yellow-100: #fef9c3;
  --color-yellow-700: #a16207;
  --color-silver-100: #e5e7eb;
  --color-silver-700: #374151;
  --color-indigo-100: #e0e7ff;
  --color-indigo-700: #4338ca;
  --color-emerald-100: #a4f4cf;
  --color-emerald-700: #007a55;
  --color-amber-100:#fef3c6;
  --color-amber-700:oklch(55.5% 0.163 48.998);
  --color-red-600: oklch(70.4% 0.191 22.216);
  --color-red-900: oklch(39.6% 0.141 25.723);
  --color-orange-100: oklch(95.4% 0.038 75.164);
  --color-orange-700: oklch(55.3% 0.195 38.402);
  --color-lime-100:oklch(96.7% 0.067 122.328);
  --color-lime-700:oklch(53.2% 0.157 131.589);
  --color-green-700: oklch(52.7% 0.154 150.069):
--color-green-100: oklch(96.2% 0.044 156.743):
  --color-teal-100: oklch(95.3% 0.051 180.801);
  --color-teal-700:  oklch(51.1% 0.096 186.391);
  --color-cyan-100: oklch(95.6% 0.045 203.388);
  --color-cyan-700: oklch(52% 0.105 223.128);
  --color-rose-100:oklch(94.1% 0.03 12.58);
  --color-rose-700:oklch(51.4% 0.222 16.935);
  --color-slate-100:oklch(96.8% 0.007 247.896);
  --color-slate-700:oklch(37.2% 0.044 257.287);

  --color-red-100: #fee2e2;
  --color-red-700: #b91c1c;
  --color-red-800: #991b1b;

  --backdrop-color: rgba(255, 255, 255, 0.1);

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);
  

    --image-grayscale: 0;
  --image-opacity: 100%;
    /* //Primary colors
    --Primary-a0:#ff0000;
    --Primary-a10:#f43016;
    --Primary-a20:#e84326;
    --Primary-a30:#dc5134;
    --Primary-a40:#cf5d41;
    --Primary-a50:#c2664d;
    
    //surface colors
    --Surface-a0: #ffffff;
    --Surface-a10:#f0f0f0;
    --Surface-a20:#e1e1e1;
    --Surface-a30:#d3d3d3;
    --Surface-a40:#c5c5c5;
    --Surface-a50:#b6b6b6;
    
    --Text-color: #000;
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
    --color-brand-600: #cf5d41 */
  } 
  --color-brand-50: #eef2ff;
  --color-brand-100: #e0e7ff;
  --color-brand-200: #c7d2fe;
  --color-brand-500: #6366f1;
  --color-brand-600: #4f46e5;
  --color-brand-700: #4338ca;
  --color-brand-800: #3730a3;
  --color-brand-900: #312e81;
  
  --border-radius-tiny: 3px;
  --border-radius-sm: 5px;
  --border-radius-md: 7px;
  --border-radius-lg: 9px;
}


*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;

  /* Creating animations for dark mode */

}

html {

  font-size: 12px;
}

body {
  color: var(--color-grey-700);
  transition: color 0.3s, background-color 0.3s;
  min-height: 100vh;
  line-height: 1.5;
  
  
}
li{
    list-style-type: none;
    font-weight: bold;
}


  

`;

export default GlobalStyles;
