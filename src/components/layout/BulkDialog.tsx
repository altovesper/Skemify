import { useEffect, useRef, useState } from 'react';
import { STATUS_LABEL, STATUS_ORDER, type Entry, type Status } from '@/domain/types';
import { actions } from '@/state/store';
import { Field } from '@/components/ui/primitives';

/** Terapkan satu isian ke banyak kegiatan sekaligus. Kolom yang dikosongkan tidak mengubah apa pun. */
export function BulkDialog({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({ penyelenggara: '', lokasi: '', jenisLampiran: '', status: '' });

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const apply = () => {
    const patch: Partial<Entry> = {};
    if (form.penyelenggara.trim()) patch.penyelenggara = form.penyelenggara.trim();
    if (form.lokasi.trim()) patch.lokasi = form.lokasi.trim();
    if (form.jenisLampiran.trim()) patch.jenisLampiran = form.jenisLampiran.trim();
    if (form.status) patch.status = form.status as Status;
    if (Object.keys(patch).length) actions.bulkUpdate(ids, patch);
    onClose();
  };

  const bind = (k: keyof typeof form) => ({ value: form[k], onChange: (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value }) });

  return (
    <dialog ref={ref} onClose={onClose} className="dlg" aria-labelledby="bulk-h">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); apply(); }}>
        <div><h2 id="bulk-h">Ubah {ids.length} formulir sekaligus</h2><p className="mt-1.5">Isi yang ingin disamakan saja. Yang kosong tidak berubah.</p></div>
        <Field label="Penyelenggara" htmlFor="b-pen"><input id="b-pen" className="input" {...bind('penyelenggara')} /></Field>
        <Field label="Lokasi atau platform" htmlFor="b-lok"><input id="b-lok" className="input" {...bind('lokasi')} /></Field>
        <Field label="Jenis lampiran bukti" htmlFor="b-lam"><input id="b-lam" className="input" {...bind('jenisLampiran')} /></Field>
        <Field label="Status" htmlFor="b-st">
          <select id="b-st" className="input" {...bind('status')}>
            <option value="">Tidak diubah</option>
            {STATUS_ORDER.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
        </Field>
        <div className="dlg-end mt-1">
          <button type="button" className="btn" onClick={onClose}>Batal</button>
          <button type="submit" className="btn btn-utama">Terapkan ke {ids.length} formulir</button>
        </div>
      </form>
    </dialog>
  );
}
