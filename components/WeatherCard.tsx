"use client";

export type WeatherIcon = "sun" | "cloud" | "rain" | "snow";

const bgFor = (icon?: string) => {
  if (!icon) return "https://imgs.search.brave.com/G2HGSaP3g0c4YFmoxAczSuZxVLiXGWhcjjDPqlEhsA8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTYy/ODY4NDk4OS92ZWN0/b3IvZ3JlZW4tbWVh/ZG93LmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1wSGszN0sx/MmU5ejFuRGltQVZL/Wl9Ic3JCd0YzWjJj/MFV2ZnpxWHYtMWRv/PQ";
  const k = icon.toLowerCase();
  if (k.includes("rain")) return "https://imgs.search.brave.com/WdNiKhdmLkqPAbY31nXAo-y0t40Mu048SFvWSUSUSvM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMx/MzExMDQ5My9waG90/by9zdG9ybXktY2xv/dWRzLWFuZC10b3Jy/ZW50aWFsLXJhaW4u/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PUVIM3pEeExBMVo4/MDZDR3lEZ0IxOWFN/REhpakxhNHp2dTY0/cWtnUU53LXc9";
  if (k.includes("cloud")) return "https://imgs.search.brave.com/t0ZmPwTdRw3CEtgwIG_AVbEml-StX_ftDo1IAwdiykg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y3JlYXRlLnZpc3Rh/LmNvbS9hcGkvbWVk/aWEvc21hbGwvMjA2/Mzg5OTM0L3N0b2Nr/LXBob3RvLWZ1bGwt/ZnJhbWUtaW1hZ2Ut/Y2xvdWR5LXNreS1i/YWNrZ3JvdW5k";
  if (k.includes("snow")) return "https://imgs.search.brave.com/gQbxCN13wE_XukUzP6naVVbNHA_YitzLYVkAMlFaCgA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDk2/MjU3Njc4L3Bob3Rv/L3Nub3d5LWZvcmVz/dC5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9T2JsSTFYTXl5/T3B5SnhqN0t3MDNt/V195WFJaQ2cxRjZU/VUVpYzAxN2xVRT0";
  return "https://imgs.search.brave.com/j8OOzwB-gQExMtc6QbD9qyBlGRjoSZnT4aUSPiR6b4Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjYv/NDU3Lzg0OC9zbWFs/bC9zdW5ueS1kYXkt/b24tYS1ncmFzc3kt/ZmllbGQtcGhvdG8u/anBlZw";
};

export default function WeatherCard({ w }: { w: { hour?: string; temp: number; icon?: string } }) {
  const bg = bgFor(w.icon);
  
  return (
    <div 
      className="relative rounded-2xl overflow-hidden shadow-lg h-40 group transition-transform hover:-translate-y-1"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${bg})` }}
      />
      
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />

      <div className="relative h-full p-4 flex flex-col justify-between text-white z-10">
        <div className="text-sm font-medium tracking-wide opacity-90 border-b border-white/30 pb-1 self-start">
            {w.hour ?? "Today"}
        </div>
        
        <div className="flex flex-col items-end">
             <div className="text-3xl font-bold">{Math.round(w.temp)}°</div>
             <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
                {w.icon ?? "Clear"}
             </div>
        </div>
      </div>
    </div>
  );
}