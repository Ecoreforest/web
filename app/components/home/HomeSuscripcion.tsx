'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Sección de suscripción mensual con 4 tiers, conectada a Stripe Checkout.
 *
 * Paso 33 — las tarjetas pasan a tener FOTO DE FONDO.
 *
 * Cómo cambiar las imágenes:
 *   cada tier tiene un campo `imagen` con una URL de Cloudinary. Las que
 *   hay puestas son de tu propia biblioteca y sirven de provisional:
 *   sustituye la URL y listo, no hay que tocar nada más.
 *
 *   Para que el texto se lea SIEMPRE, encima de la foto va un degradado
 *   oscuro (de transparente arriba a casi negro abajo) y el texto es
 *   claro. Por eso conviene que las fotos sean más bien oscuras o con
 *   la zona inferior sin detalle importante. Formato vertical
 *   (retrato), porque la tarjeta es alta y estrecha.
 *
 * La lógica de pago (Stripe) no ha cambiado nada.
 */

type Tier = {
  id: string;
  nombre: string;
  precio: string;
  periodo: string;
  hook: string;
  ritmo: string;
  beneficios: string[];
  cta: string;
  /** Foto de fondo de la tarjeta. Cámbiala por la que quieras. */
  imagen: string;
  /** Texto alternativo de la foto (accesibilidad y SEO). */
  alt: string;
  /**
   * Fuerza del degradado oscuro que va encima de la foto.
   * Se ajusta por tarjeta porque las fotos no tienen el mismo brillo:
   * una foto ya oscura necesita poco, una clara necesita mucho.
   * Son clases Tailwind completas a propósito (Tailwind no entiende
   * clases construidas a trozos, tienen que estar escritas enteras).
   */
  oscurecer: string;
};

const tiers: Tier[] = [
  {
    id: 'semilla',
    nombre: 'Semilla',
    precio: '5',
    periodo: '€/mes',
    hook: '12 plantones al año',
    ritmo: '1 plantón cada mes',
    beneficios: [
      'Reporte anual de impacto',
      'Newsletter trimestral del proyecto',
      'Tu nombre en el muro de socios',
      'Baja cuando quieras, sin permanencia',
    ],
    cta: 'Hacerme socio Semilla',
    imagen:
      'https://res.cloudinary.com/dekgmk73i/image/upload/q_auto/f_auto/v1798173965/semilla_n9vssf.jpg',
    alt: 'Bellotas recogidas, listas para germinar',
    oscurecer: 'from-ink/55 via-ink/72 to-ink/93',
  },
  {
    id: 'planton',
    nombre: 'Plantón',
    precio: '15',
    periodo: '€/mes',
    hook: '36 plantones al año',
    ritmo: '3 plantones cada mes',
    beneficios: [
      'Todo lo de Semilla',
      'Trazabilidad por parcela asignada',
      'Reporte trimestral por parcela',
      'Invitación a eventos del proyecto',
    ],
    cta: 'Hacerme socio Plantón',
    imagen:
      'https://res.cloudinary.com/dekgmk73i/image/upload/q_auto/f_auto/v1798173957/planton_tncff4.jpg',
    alt: 'Follaje joven y denso en penumbra',
    oscurecer: 'from-ink/25 via-ink/48 to-ink/82',
  },
  {
    id: 'bosque',
    nombre: 'Bosque',
    precio: '50',
    periodo: '€/mes',
    hook: '144 plantones al año',
    ritmo: '12 plantones cada mes',
    beneficios: [
      'Todo lo de Plantón',
      'Trazabilidad por árbol con ID único',
      'Invitación a una plantación al año',
      'Visita técnica a parcela en curso',
    ],
    cta: 'Hacerme socio Bosque',
    imagen:
      'https://res.cloudinary.com/dekgmk73i/image/upload/q_auto/f_auto/v1798173947/bosque_fpo8lv.jpg',
    alt: 'Bosque maduro con la luz entrando entre los troncos',
    oscurecer: 'from-ink/42 via-ink/62 to-ink/89',
  },
  {
    id: 'libre',
    nombre: 'Tú eliges',
    precio: 'Libre',
    periodo: 'desde 1 €/mes',
    hook: 'La cantidad que quieras',
    ritmo: 'Sin permanencia · beneficios proporcionales',
    beneficios: [
      'Aportación mensual a tu medida',
      'Cualquier cantidad construye bosque',
      'Beneficios proporcionales al importe',
      'Reporte personalizado anual',
    ],
    cta: 'Aportar',
    imagen:
      'https://res.cloudinary.com/dekgmk73i/image/upload/q_auto/f_auto/v1798173972/tueliges_jga7l7.jpg',
    alt: 'Masa forestal vista desde el aire',
    oscurecer: 'from-ink/22 via-ink/42 to-ink/80',
  },
];

export default function HomeSuscripcion() {
  const [loadingTier, setLoadingTier] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [errores, setErrores] = useState<Record<string, string>>({});

  const iniciarCheckout = async (tier: string, extra?: { customAmount?: number }) => {
    setLoadingTier(tier);
    setErrores((e) => ({ ...e, [tier]: '' }));
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, customAmount: extra?.customAmount }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'No pudimos iniciar el pago.');
      }
      window.location.href = data.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error inesperado.';
      setErrores((e) => ({ ...e, [tier]: message }));
      setLoadingTier(null);
    }
  };

  const clickTierFijo = (tier: string) => () => iniciarCheckout(tier);

  const clickLibre = () => {
    const amount = parseFloat(customAmount.replace(',', '.'));
    if (!amount || amount < 1) {
      setErrores((e) => ({
        ...e,
        libre: 'Introduce una cantidad de al menos 1 €.',
      }));
      return;
    }
    iniciarCheckout('libre', { customAmount: amount });
  };

  return (
    <section
      id="suscripcion"
      className="relative py-24 lg:py-32 bg-bone overflow-hidden scroll-mt-20"
    >
      <div className="container-x max-w-7xl">
        <div className="max-w-3xl mb-16 lg:mb-20">
          <SectionEyebrow>Hazte socio</SectionEyebrow>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-lg font-semibold tracking-tight text-balance"
          >
            Mil semillas,{' '}
            <span className="italic-display font-normal">un solo bosque.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 text-lg lg:text-xl text-smoke leading-relaxed max-w-2xl"
          >
            Cuatro formas de sumar cada mes. Sin permanencia y con
            trazabilidad pública de a dónde va cada euro.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, i) => {
            const isLoading = loadingTier === tier.id;
            const isLibre = tier.id === 'libre';
            const error = errores[tier.id];

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative isolate flex flex-col overflow-hidden rounded-sm bg-ink min-h-[32rem]"
              >
                {/* Foto de fondo */}
                <Image
                  src={tier.imagen}
                  alt={tier.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />

                {/* Degradado: garantiza que el texto se lea sobre cualquier foto */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-b ${tier.oscurecer}`}
                />

                {/* Contenido */}
                <div className="relative z-10 flex flex-col flex-1 p-8 lg:p-10">
                  <div className="mb-8">
                    <h3
                      className="font-semibold tracking-tight leading-[0.95] mb-3 text-bone"
                      style={{ fontSize: 'clamp(1.75rem, 2.6vw, 2.25rem)' }}
                    >
                      {tier.nombre}
                      <span className="italic-display font-normal text-bone/70">.</span>
                    </h3>
                    <p className="text-base font-medium leading-tight text-bone">
                      {tier.hook}
                    </p>
                    <p className="text-sm leading-relaxed mt-2 text-bone/70">
                      {tier.ritmo}
                    </p>
                  </div>

                  <div className="mb-8 pb-8 border-b border-bone/20">
                    {isLibre ? (
                      <div>
                        <label
                          htmlFor="libre-amount"
                          className="block font-mono text-[10px] uppercase tracking-[0.25em] mb-3 text-bone/70"
                        >
                          Elige tu cantidad
                        </label>
                        <div className="flex items-baseline gap-2">
                          <input
                            id="libre-amount"
                            type="number"
                            min={1}
                            max={5000}
                            step={1}
                            value={customAmount}
                            onChange={(e) => setCustomAmount(e.target.value)}
                            placeholder="10"
                            disabled={isLoading}
                            className="w-full font-semibold tracking-tighter leading-none focus:outline-none border-b py-1 disabled:opacity-50 bg-transparent border-bone/25 focus:border-bone/70 text-bone placeholder:text-bone/40"
                            style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
                          />
                          <span
                            className="italic-display font-normal ml-1 text-bone/80"
                            style={{ fontSize: '1.4rem' }}
                          >
                            €/mes
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p
                        className="font-semibold tracking-tighter leading-none text-bone"
                        style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
                      >
                        {tier.precio}
                        <span
                          className="italic-display font-normal ml-1 text-bone/80"
                          style={{ fontSize: '0.45em' }}
                        >
                          {tier.periodo}
                        </span>
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-10 flex-1">
                    {tier.beneficios.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm leading-relaxed text-bone/85"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full shrink-0 bg-bone" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={isLibre ? clickLibre : clickTierFijo(tier.id)}
                    disabled={isLoading}
                    className="block w-full text-center px-6 py-3.5 rounded-full font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 bg-bone text-ink hover:bg-bone/90"
                  >
                    {isLoading ? 'Preparando pago…' : tier.cta}
                  </button>

                  {error && (
                    <p className="mt-4 text-xs leading-relaxed text-bone">
                      {error}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
