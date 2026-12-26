import { useEffect, useRef } from 'react';
import { BRAND, SCRIPTA } from '@/domain/brand';
import { actions, useStore } from '@/state/store';

/** Logo maskot SCRIPTA. Versi kecil dipakai di footer agar ringan. */
export function ScriptaMark({ size = 44 }: { size?: number }) {
  const file = size > 48 ? 'scripta.png' : 'scripta-sm.png';
  return <img src={`${import.meta.env.BASE_URL}${file}`} alt="" width={size} height={size} className="shrink-0 object-contain drop-shadow-[0_1px_1.5px_rgba(18,40,28,.45)]" style={{ width: size, height: size }} />;
}

/** Perkenalan SCRIPTA Team, dibuka dari menu Data. Tidak muncul sendiri supaya layar pertama langsung bisa dipakai. */
export function ScriptaPromo() {
  const open = useStore((s) => s.promoOpen);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => actions.setPromo(false);

  return (
    <dialog ref={ref} onClose={close} onClick={(e) => e.target === e.currentTarget && close()} className="dlg" aria-labelledby="scripta-h">
      <div className="flex items-center gap-5"><ScriptaMark size={92} /><h2 id="scripta-h">{BRAND.name} dibangun oleh {SCRIPTA.team}</h2></div>
      <p className="mt-5">Kami membuat {BRAND.name} supaya mahasiswa PENS tidak mengetik formulir yang sama berkali-kali.</p>
      <p className="mt-3">Butuh website, aplikasi, atau alat untuk kampus, organisasi, atau usahamu? Ceritakan ke <a className="link" href={SCRIPTA.mailto}>{SCRIPTA.email}</a>.</p>
      <div className="dlg-end mt-6">
        <button type="button" className="btn" onClick={close}>Tutup</button>
        <a href={SCRIPTA.siteUrl} target="_blank" rel="noreferrer" className="btn btn-utama">Kunjungi {SCRIPTA.site}</a>
      </div>
    </dialog>
  );
}
