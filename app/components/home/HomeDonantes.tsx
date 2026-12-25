'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Quién financia el proyecto.
 *
 * DOS COSAS QUE TIENES QUE RELLENAR TÚ ANTES DE PUBLICAR ESTA SECCIÓN:
 *
 * 1) IMPORTE y MONEDA. Me dijiste «10.000 euros dolares» y no sé cuál de
 *    las dos es. Las subvenciones de Patagonia suelen ir en dólares.
 *    Cámbialo abajo en IMPORTE.
 *
 * 2) EL LOGO. No dibujo el logo de Patagonia a mano: es una marca
 *    registrada y tiene que ser su archivo oficial. Cuando te lo manden
 *    (suele venir en el pack de material para entidades beneficiarias,
 *    junto con las normas de uso), lo pones en  public/logos/patagonia.svg
 *    y cambias LOGO_PATAGONIA de null a '/logos/patagonia.svg'.
 *    Mientras esté en null, la sección sale con el nombre en texto y se
 *    ve perfectamente bien; no sale ninguna imagen rota.
 *
 *    Importante: muchas convocatorias tienen reglas sobre CÓMO y CUÁNDO
 *    se puede anunciar la ayuda y usar el logo. Antes de subir esto,
 *    mira la carta de concesión / el acuerdo y confirma que puedes.
 */

const IMPORTE = '10.000 $'; // ← confirma si son dólares o euros
const ANIO = '2027'; // ← año al que se destina la ayuda

/** Ruta del logo oficial dentro de /public. null = aún no lo tenemos. */
const LOGO_PATAGONIA: string | null = null;

export default function HomeDonantes() {
  return (
    <section className="relative py-24 lg:py-32 bg-ivory border-t border-ash/60 overflow-hidden">
      <div className="container-x max-w-6xl">
        <div className="max-w-3xl">
          <SectionEyebrow>Quién lo financia</SectionEyebrow>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-sm font-semibold tracking-tight text-balance"
          >
            Un bosque no se planta solo,{' '}
            <span className="italic-display font-normal">
              y tampoco se paga solo.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 text-lg text-smoke leading-relaxed max-w-2xl"
          >
            Publicamos de dónde sale el dinero por el mismo motivo por el que
            publicamos las cifras de supervivencia: porque es comprobable.
          </motion.p>
        </div>

        {/* Tarjeta de la ayuda */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-20 border-t border-ash pt-12"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Logo / nombre */}
            <div className="lg:col-span-4">
              {LOGO_PATAGONIA ? (
                <div className="relative h-16 w-full max-w-[220px]">
                  <Image
                    src={LOGO_PATAGONIA}
                    alt="Patagonia"
                    fill
                    sizes="220px"
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                <p className="text-2xl lg:text-3xl font-semibold tracking-tight text-ink">
                  Patagonia
                </p>
              )}

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                Entidad financiadora
              </p>
            </div>

            {/* Datos */}
            <div className="lg:col-span-8">
              <p className="text-display-sm font-semibold tracking-tighter leading-none text-ink">
                {IMPORTE}
              </p>

              <p className="mt-6 text-base lg:text-lg text-ink/85 leading-relaxed max-w-2xl">
                Ayuda concedida para trabajos de reforestación. Se destina
                íntegramente a terreno: compra de planta, compost certificado,
                preparación del suelo y el seguimiento posterior de las
                parcelas.
              </p>

              <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-ash pt-8">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Destino
                  </dt>
                  <dd className="mt-2 text-sm text-ink/85 leading-relaxed">
                    Reforestación y restauración de suelo
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Ejercicio
                  </dt>
                  <dd className="mt-2 text-sm text-ink/85 leading-relaxed">
                    {ANIO}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Qué no cubre
                  </dt>
                  <dd className="mt-2 text-sm text-ink/85 leading-relaxed">
                    Ni estructura ni sueldos. Solo ejecución en campo.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                    Justificación
                  </dt>
                  <dd className="mt-2 text-sm text-ink/85 leading-relaxed">
                    Se publicará en la ficha de la misión correspondiente.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>

        <p className="mt-12 text-xs text-smoke leading-relaxed max-w-2xl">
          Las marcas y logotipos de terceros pertenecen a sus titulares y se
          muestran únicamente para identificar a quien financia el proyecto.
          Nada en esta página implica que esas entidades respalden ninguna otra
          actividad de EcoReforest.
        </p>
      </div>
    </section>
  );
}
