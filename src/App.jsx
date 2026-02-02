import './App.css'

function App() {

  return (
    <div class="bg-neutral-950 text-white">
          {/* <!-- HERO SECTION --> */}
    <section class="relative overflow-hidden">
      {/* <!-- Background image --> */}
      <div
        class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"
      ></div>

      {/* <!-- Overlay --> */}
      <div class="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/70 to-neutral-950/30"></div>

      {/* <!-- Decorative blur --> */}
      <div class="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"></div>
      <div class="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"></div>

      <div class="relative mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          {/* <!-- Copy --> */}
          <div>
            <div
              class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
            >
              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              Buka hari ini • 08.00 – 22.00
            </div>

            <h1 class="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Kopi spesialti, suasana nyaman, dibuat untuk
              <span class="text-amber-300">hari terbaikmu</span>.
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Dari biji pilihan hingga seduhan presisi. Nikmati espresso, manual brew, dan pastry fresh
              setiap hari—di tempat atau dibawa pulang.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#menu"
                class="inline-flex items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
              >
                Lihat Menu
              </a>

              <a
                href="#reservasi"
                class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Reservasi Meja
              </a>
            </div>

            {/* <!-- Stats --> */}
            <div class="mt-10 grid max-w-xl grid-cols-3 gap-4">
              <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p class="text-2xl font-semibold">4.9</p>
                <p class="mt-1 text-xs text-white/70">Rating pelanggan</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p class="text-2xl font-semibold">20+</p>
                <p class="mt-1 text-xs text-white/70">Varian minuman</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p class="text-2xl font-semibold">10 menit</p>
                <p class="mt-1 text-xs text-white/70">Rata-rata sajian</p>
              </div>
            </div>
          </div>

          {/* <!-- Card / Visual --> */}
          <div class="lg:pl-10">
            <div class="relative mx-auto max-w-md">
              <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div class="flex items-start justify-between">
                  <div>
                    <p class="text-sm text-white/70">Signature hari ini</p>
                    <h2 class="mt-1 text-2xl font-semibold">Caramel Oat Latte</h2>
                  </div>
                  <span class="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                    Best Seller
                  </span>
                </div>

                <div class="mt-5 rounded-2xl bg-neutral-900/60 p-4">
                  <ul class="space-y-3 text-sm text-white/80">
                    <li class="flex items-center justify-between">
                      <span>Espresso blend</span><span class="text-white/60">double shot</span>
                    </li>
                    <li class="flex items-center justify-between">
                      <span>Oat milk</span><span class="text-white/60">creamy</span>
                    </li>
                    <li class="flex items-center justify-between">
                      <span>Caramel</span><span class="text-white/60">balanced</span>
                    </li>
                  </ul>
                </div>

                <div class="mt-6 flex items-center justify-between">
                  <p class="text-lg font-semibold">
                    Rp 32.000 <span class="text-sm font-normal text-white/60">/ gelas</span>
                  </p>
                  <a
                    href="#order"
                    class="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
                  >
                    Pesan sekarang
                  </a>
                </div>
              </div>

              {/* <!-- Floating badge --> */}
              <div class="absolute -left-6 -top-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm backdrop-blur">
                <p class="font-semibold">Wi‑Fi cepat</p>
                <p class="text-xs text-white/70">colokan tersedia</p>
              </div>

              <div class="absolute -bottom-6 -right-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm backdrop-blur">
                <p class="font-semibold">Beans fresh</p>
                <p class="text-xs text-white/70">roasted weekly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* <!-- MENU --> */}
    <section id="menu" class="relative overflow-hidden bg-neutral-950">
    {/* <!-- subtle background --> */}
    <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_10%,rgba(251,191,36,0.12),transparent_60%),radial-gradient(50%_50%_at_90%_90%,rgba(16,185,129,0.08),transparent_55%)]"></div>

    <div class="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        {/* <!-- Header --> */}
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
            <div
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
            >
            <span class="h-2 w-2 rounded-full bg-amber-300"></span>
            Menu pilihan • espresso • manual brew • pastry
            </div>

            <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Menu yang bikin balik lagi
            </h2>
            <p class="mt-3 text-white/70">
            Semua dibuat dari bahan premium dan racikan yang konsisten—pilih favoritmu, dari kopi sampai cemilan.
            </p>
        </div>

        <div class="flex gap-3">
            <a
            href="#order"
            class="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
            >
            Order Online
            </a>
            <a
            href="#reservasi"
            class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
            Reservasi
            </a>
        </div>
        </div>

        {/* <!-- Category pills --> */}
        <div class="mt-10 flex flex-wrap gap-2">
        <button class="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950">Best Seller</button>
        <button class="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur hover:bg-white/10">
            Espresso
        </button>
        <button class="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur hover:bg-white/10">
            Manual Brew
        </button>
        <button class="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur hover:bg-white/10">
            Non Coffee
        </button>
        <button class="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur hover:bg-white/10">
            Pastry
        </button>
        </div>

        {/* <!-- Grid --> */}
        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* <!-- Card --> */}
        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">Caramel Oat Latte</h3>
                <p class="mt-1 text-sm text-white/65">Espresso, oat milk, caramel (balanced)</p>
            </div>
            <span class="shrink-0 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                Best
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 32.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">
                + Tambah
            </a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Hot/Ice</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Oat friendly</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Sweet</span>
            </div>
        </article>

        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">Espresso</h3>
                <p class="mt-1 text-sm text-white/65">Double shot, bold & clean finish</p>
            </div>
            <span class="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                Classic
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 22.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">+ Tambah</a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Hot</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Strong</span>
            </div>
        </article>

        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">Americano</h3>
                <p class="mt-1 text-sm text-white/65">Espresso + water, smooth and light</p>
            </div>
            <span class="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                Daily
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 25.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">+ Tambah</a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Hot/Ice</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Clean</span>
            </div>
        </article>

        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">V60 (Seasonal Beans)</h3>
                <p class="mt-1 text-sm text-white/65">Floral, citrus, tea-like body</p>
            </div>
            <span class="shrink-0 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                Manual Brew
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 35.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">+ Tambah</a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Hot</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Fruity</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Light roast</span>
            </div>
        </article>

        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">Matcha Latte</h3>
                <p class="mt-1 text-sm text-white/65">Ceremonial matcha, creamy milk</p>
            </div>
            <span class="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                Non Coffee
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 30.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">+ Tambah</a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Hot/Ice</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Creamy</span>
            </div>
        </article>

        <article class="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
            <div class="flex items-start justify-between gap-4">
            <div>
                <h3 class="text-lg font-semibold">Butter Croissant</h3>
                <p class="mt-1 text-sm text-white/65">Flaky, buttery, freshly baked</p>
            </div>
            <span class="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                Pastry
            </span>
            </div>

            <div class="mt-5 flex items-center justify-between">
            <p class="text-base font-semibold">Rp 24.000</p>
            <a href="#order" class="text-sm font-semibold text-amber-200 hover:text-amber-100">+ Tambah</a>
            </div>

            <div class="mt-4 h-px bg-white/10"></div>

            <div class="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Fresh</span>
            <span class="rounded-full border border-white/10 bg-neutral-900/40 px-3 py-1">Buttery</span>
            </div>
        </article>
        </div>

        {/* <!-- Bottom info bar --> */}
        <div class="mt-10 grid gap-4 lg:grid-cols-3">
        <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p class="text-sm text-white/70">Preferensi</p>
            <p class="mt-1 font-semibold">Oat / Low sugar tersedia</p>
        </div>
        <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p class="text-sm text-white/70">Takeaway</p>
            <p class="mt-1 font-semibold">Siap dalam 10–15 menit</p>
        </div>
        <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p class="text-sm text-white/70">Beans</p>
            <p class="mt-1 font-semibold">Roasted weekly • seasonal</p>
        </div>
        </div>
    </div>
    </section>

    {/* <!-- RESERVASI --> */}
    <section id="reservasi" class="relative overflow-hidden bg-neutral-950">
    {/* <!-- subtle background --> */}
    <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_15%_20%,rgba(16,185,129,0.10),transparent_60%),radial-gradient(55%_55%_at_85%_10%,rgba(251,191,36,0.10),transparent_55%)]"></div>
    <div class="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"></div>
    <div class="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"></div>

    <div class="relative mx-auto max-w-7xl px-6 py-16 lg:py-20">
        {/* <!-- Header --> */}
        <div class="max-w-2xl">
        <div
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
        >
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Reservasi meja • cepat & mudah
        </div>

        <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Reservasi untuk momen yang lebih nyaman
        </h2>
        <p class="mt-3 text-white/70">
            Booking dulu biar nggak kehabisan tempat. Cocok untuk kerja, meeting kecil, atau quality time.
        </p>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-5">
        {/* <!-- Form --> */}
        <div class="lg:col-span-3">
            <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
            <form class="grid gap-4 sm:grid-cols-2" action="#" method="post">
                <div class="sm:col-span-2">
                <label class="text-sm font-semibold text-white/90">Nama</label>
                <input
                    type="text"
                    placeholder="Nama lengkap"
                    class="mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none ring-0 transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                />
                </div>

                <div>
                <label class="text-sm font-semibold text-white/90">No. WhatsApp</label>
                <input
                    type="tel"
                    placeholder="08xxxxxxxxxx"
                    class="mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                />
                </div>

                <div>
                <label class="text-sm font-semibold text-white/90">Jumlah orang</label>
                <select
                    class="mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                >
                    <option>1 orang</option>
                    <option>2 orang</option>
                    <option>3 orang</option>
                    <option>4 orang</option>
                    <option>5 orang</option>
                    <option>6 orang</option>
                    <option>7 orang</option>
                    <option>8+ orang</option>
                </select>
                </div>

                <div>
                <label class="text-sm font-semibold text-white/90">Tanggal</label>
                <input
                    type="date"
                    class="mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                />
                </div>

                <div>
                <label class="text-sm font-semibold text-white/90">Jam</label>
                <input
                    type="time"
                    class="mt-2 w-full rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                />
                </div>

                <div class="sm:col-span-2">
                <label class="text-sm font-semibold text-white/90">Catatan (opsional)</label>
                <textarea
                    rows="4"
                    placeholder="Contoh: dekat colokan, area non-smoking, dll."
                    class="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-amber-300/40 focus:bg-neutral-900/70"
                ></textarea>
                </div>

                <div class="sm:col-span-2 mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p class="text-xs text-white/60">
                    Dengan klik <span class="text-white/80">Konfirmasi Reservasi</span>, kamu setuju dihubungi via WhatsApp.
                </p>

                <button
                    type="submit"
                    class="inline-flex items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
                >
                    Konfirmasi Reservasi
                </button>
                </div>
            </form>
            </div>

            {/* <!-- Quick contact --> */}
            <div class="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                <p class="text-sm text-white/70">Butuh cepat?</p>
                <p class="mt-1 font-semibold">Chat admin untuk booking instan</p>
                </div>
                <a
                href="#"
                class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                Chat WhatsApp
                </a>
            </div>
            </div>
        </div>

        {/* <!-- Info / side card --> */}
        <aside class="lg:col-span-2">
            <div class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
            <p class="text-sm text-white/70">Info reservasi</p>
            <h3 class="mt-2 text-xl font-semibold">Yang perlu kamu tahu</h3>

            <div class="mt-5 space-y-4 text-sm text-white/75">
                <div class="rounded-2xl bg-neutral-900/60 p-4">
                <p class="font-semibold text-white">Jam operasional</p>
                <p class="mt-1">Setiap hari • 08.00 – 22.00</p>
                </div>

                <div class="rounded-2xl bg-neutral-900/60 p-4">
                <p class="font-semibold text-white">Durasi</p>
                <p class="mt-1">Maks. 2 jam (bisa extend jika tidak full)</p>
                </div>

                <div class="rounded-2xl bg-neutral-900/60 p-4">
                <p class="font-semibold text-white">Kebijakan</p>
                <p class="mt-1">Toleransi keterlambatan 15 menit</p>
                </div>
            </div>

            <div class="mt-6 h-px bg-white/10"></div>

            <div class="mt-6 grid grid-cols-2 gap-3">
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p class="text-xs text-white/60">Area</p>
                <p class="mt-1 font-semibold">Indoor</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p class="text-xs text-white/60">Smoking</p>
                <p class="mt-1 font-semibold">Outdoor only</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p class="text-xs text-white/60">Wi‑Fi</p>
                <p class="mt-1 font-semibold">Fast</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p class="text-xs text-white/60">Payment</p>
                <p class="mt-1 font-semibold">Cashless</p>
                </div>
            </div>
            </div>

            {/* <!-- Map placeholder --> */}
            <div class="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
            <div class="p-6">
                <p class="text-sm text-white/70">Lokasi</p>
                <p class="mt-1 font-semibold">Jl. Contoh No. 12, Kotamu</p>
            </div>
            <div class="h-48 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
                <div class="flex h-full items-center justify-center text-sm text-white/60">
                Embed Google Maps di sini
                </div>
            </div>
            </div>
        </aside>
        </div>
    </div>
    </section>

    {/* <!-- FOOTER --> */}
    <footer class="relative overflow-hidden bg-neutral-950">
    {/* <!-- subtle background --> */}
    <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_110%,rgba(251,191,36,0.10),transparent_60%),radial-gradient(50%_50%_at_90%_-10%,rgba(16,185,129,0.08),transparent_55%)]"></div>

    <div class="relative mx-auto max-w-7xl px-6 py-14">
        <div class="grid gap-10 lg:grid-cols-12">
        {/* <!-- Brand --> */}
        <div class="lg:col-span-4">
            <div class="inline-flex items-center gap-2">
            <span class="h-3 w-3 rounded-full bg-amber-300"></span>
            <p class="text-lg font-semibold tracking-tight">KopiRuang</p>
            </div>

            <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Coffeeshop spesialti dengan suasana nyaman untuk kerja, ngobrol, dan recharge. Beans fresh roasted, racikan konsisten.
            </p>

            <div class="mt-6 flex gap-3">
            <a
                href="#"
                class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
            >
                Instagram
            </a>
            <a
                href="#"
                class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
            >
                TikTok
            </a>
            <a
                href="#"
                class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
            >
                Maps
            </a>
            </div>
        </div>

        {/* <!-- Links --> */}
        <div class="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
            <p class="text-sm font-semibold text-white">Menu</p>
            <ul class="mt-4 space-y-3 text-sm text-white/70">
                <li><a class="hover:text-white" href="#menu">Best Seller</a></li>
                <li><a class="hover:text-white" href="#menu">Espresso</a></li>
                <li><a class="hover:text-white" href="#menu">Manual Brew</a></li>
                <li><a class="hover:text-white" href="#menu">Pastry</a></li>
            </ul>
            </div>

            <div>
            <p class="text-sm font-semibold text-white">Bantuan</p>
            <ul class="mt-4 space-y-3 text-sm text-white/70">
                <li><a class="hover:text-white" href="#reservasi">Reservasi</a></li>
                <li><a class="hover:text-white" href="#order">Order online</a></li>
                <li><a class="hover:text-white" href="#">FAQ</a></li>
                <li><a class="hover:text-white" href="#">Kebijakan</a></li>
            </ul>
            </div>

            <div>
            <p class="text-sm font-semibold text-white">Kontak</p>
            <ul class="mt-4 space-y-3 text-sm text-white/70">
                <li>
                <span class="text-white/50">WhatsApp:</span>
                <a class="hover:text-white" href="#"> +62 812-3456-7890</a>
                </li>
                <li>
                <span class="text-white/50">Email:</span>
                <a class="hover:text-white" href="#"> hello@kopiruang.com</a>
                </li>
                <li>
                <span class="text-white/50">Alamat:</span>
                <span> Jl. Contoh No. 12, Kotamu</span>
                </li>
                <li>
                <span class="text-white/50">Jam:</span>
                <span> 08.00 – 22.00</span>
                </li>
            </ul>
            </div>
        </div>
        </div>

        {/* <!-- Bottom bar --> */}
        <div class="mt-12 h-px bg-white/10"></div>

        <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-white/60">
            © <span id="year"></span> KopiRuang. All rights reserved.
        </p>

        <div class="flex flex-wrap gap-3">
            <a
            href="#"
            class="text-sm font-semibold text-white/70 hover:text-white"
            >
            Terms
            </a>
            <span class="text-white/20">•</span>
            <a
            href="#"
            class="text-sm font-semibold text-white/70 hover:text-white"
            >
            Privacy
            </a>
            <span class="text-white/20">•</span>
            <a
            href="#"
            class="text-sm font-semibold text-white/70 hover:text-white"
            >
            Cookies
            </a>
        </div>
        </div>
    </div>

    <script>
        document.getElementById("year").textContent = new Date().getFullYear();
    </script>
    </footer>
    </div>
  )
}

export default App
