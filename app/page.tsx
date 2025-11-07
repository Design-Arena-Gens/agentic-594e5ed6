"use client";

import { useCallback, useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';

type FlyerFields = {
  headline: string;
  subheadline: string;
  phone: string;
  email: string;
  website: string;
  city: string;
  primaryHex: string;
  services: string[];
};

const DEFAULTS: FlyerFields = {
  headline: 'Compra o vende tu inmueble con total confianza',
  subheadline: 'Asesor?a integral, evaluaci?n precisa y cierre ?gil con Eje 360',
  phone: '+52 55 1234 5678',
  email: 'contacto@eje360.com',
  website: 'eje360.com',
  city: 'CDMX y ?rea Metropolitana',
  primaryHex: '#0ea5e9',
  services: ['Compra', 'Venta']
};

export default function HomePage() {
  const [fields, setFields] = useState<FlyerFields>(DEFAULTS);
  const [logo, setLogo] = useState<string | null>(null);
  const flyerRef = useRef<HTMLDivElement>(null);

  const gradient = useMemo(() => {
    const base = fields.primaryHex || '#0ea5e9';
    return `linear-gradient(135deg, ${base}22 0%, ${base}11 35%, transparent 100%)`;
  }, [fields.primaryHex]);

  const onLogoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result as string);
    reader.readAsDataURL(file);
  }, []);

  const downloadPng = useCallback(async () => {
    if (!flyerRef.current) return;
    const dataUrl = await toPng(flyerRef.current, { cacheBust: true, pixelRatio: 2 });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'volante-eje-360.png';
    a.click();
  }, []);

  const set = (key: keyof FlyerFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields(prev => ({ ...prev, [key]: e.target.value }));
  };

  return (
    <main className="min-h-screen p-6 sm:p-10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-start">
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-semibold">Dise?ador de volante ? Eje 360</h1>
            <button onClick={downloadPng} className="rounded-md bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 shadow-glow transition-all">Descargar PNG</button>
          </div>

          <div
            ref={flyerRef}
            className="a4 relative overflow-hidden rounded-xl bg-white shadow-xl border border-slate-200"
            style={{ backgroundImage: gradient }}
          >
            {/* Decorative elements */}
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-200 blur-3xl opacity-60" />
            <div className="absolute top-24 -left-32 w-[32rem] h-[32rem] bg-gradient-to-br from-brand-300 to-brand-100 rotate-12 rounded-3xl blur-2xl opacity-50" />

            {/* Content grid */}
            <div className="relative z-10 h-full p-10 flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white/70 backdrop-blur border border-white/60 rounded-xl flex items-center justify-center overflow-hidden shadow-md">
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logo} alt="Logo Eje 360" className="w-full h-full object-contain p-2" />
                  ) : (
                    <div className="text-center text-xs text-slate-500 p-2">
                      Sube tu logo
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-sm uppercase tracking-widest text-brand-700 font-semibold">Eje 360</div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">{fields.headline}</h2>
                  <p className="text-slate-600 mt-2 max-w-2xl">{fields.subheadline}</p>
                </div>
              </div>

              {/* Feature band */}
              <div className="mt-8 grid grid-cols-3 gap-4">
                {fields.services.map((svc) => (
                  <div key={svc} className="rounded-xl border border-white/60 bg-white/70 backdrop-blur px-4 py-3 text-center shadow-sm">
                    <div className="text-sm font-semibold text-slate-700">{svc}</div>
                  </div>
                ))}
              </div>

              {/* Hero property card placeholder */}
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="col-span-2 md:col-span-1 rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
                  <div className="h-56 bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center text-slate-500">
                    Fotograf?a del inmueble
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">Tu propiedad, al mejor precio</div>
                      <span className="text-brand-700 text-sm font-medium">Aval?o sin costo</span>
                    </div>
                    <div className="mt-2 text-sm text-slate-600">{fields.city}</div>
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1 rounded-2xl border border-white/60 bg-white/70 backdrop-blur p-6 shadow">
                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1 rounded-full bg-brand-500" /> Asesor?a legal y fiscal transparente</li>
                    <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1 rounded-full bg-brand-500" /> Promoci?n digital con alcance 360?</li>
                    <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1 rounded-full bg-brand-500" /> Reportes semanales y comunicaci?n constante</li>
                    <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1 rounded-full bg-brand-500" /> Red de aliados: brokers, notar?as, valuadores</li>
                  </ul>

                  <div className="mt-6">
                    <div className="text-xs uppercase tracking-widest text-slate-500">Cont?ctanos</div>
                    <div className="mt-2 text-slate-800 font-medium">{fields.phone}</div>
                    <div className="text-slate-600">{fields.email} ? {fields.website}</div>
                  </div>
                </div>
              </div>

              {/* CTA footer */}
              <div className="mt-auto pt-8">
                <div className="w-full rounded-2xl bg-brand-600 text-white p-6 shadow-lg flex items-center justify-between">
                  <div>
                    <div className="text-sm uppercase tracking-wider/loose text-white/80">Eje 360 Inmobiliaria</div>
                    <div className="text-xl font-semibold">Agenda una consultor?a gratuita hoy</div>
                  </div>
                  <div className="rounded-lg bg-white text-brand-700 px-4 py-2 font-semibold shadow-sm">?Empezar!</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-8">
          <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200 p-5 shadow">
            <h3 className="font-semibold text-slate-900">Personalizar</h3>
            <div className="mt-4 space-y-4">
              <label className="block text-sm">
                <span className="text-slate-600">Logo de la marca</span>
                <input type="file" accept="image/*" onChange={onLogoChange} className="mt-1 block w-full text-sm" />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600">Color primario</span>
                <input type="color" value={fields.primaryHex} onChange={set('primaryHex')} className="mt-1 h-10 w-full" />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600">Titular</span>
                <input value={fields.headline} onChange={set('headline')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600">Subt?tulo</span>
                <textarea value={fields.subheadline} onChange={set('subheadline')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" rows={3} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm">
                  <span className="text-slate-600">Tel?fono</span>
                  <input value={fields.phone} onChange={set('phone')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
                </label>
                <label className="block text-sm">
                  <span className="text-slate-600">Email</span>
                  <input value={fields.email} onChange={set('email')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
                </label>
              </div>
              <label className="block text-sm">
                <span className="text-slate-600">Sitio web</span>
                <input value={fields.website} onChange={set('website')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600">Ciudad o zona</span>
                <input value={fields.city} onChange={set('city')} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
              </label>
              <fieldset className="block text-sm">
                <legend className="text-slate-600">Servicios</legend>
                <div className="mt-2 flex gap-2">
                  {['Compra', 'Venta'].map(opt => {
                    const checked = fields.services.includes(opt);
                    return (
                      <label key={opt} className={`px-3 py-1.5 rounded-full border text-sm cursor-pointer ${checked ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-300'}`}
                        onClick={() => setFields(prev => ({
                          ...prev,
                          services: prev.services.includes(opt) ? prev.services.filter(s => s !== opt) : [...prev.services, opt]
                        }))}
                      >{opt}</label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">Consejo: utiliza una foto del inmueble en alta resoluci?n al imprimir.</p>
        </aside>
      </div>
    </main>
  );
}
