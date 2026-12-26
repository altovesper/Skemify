import { LINK } from '@/domain/catalog';
import { deadlineOf, fmtDate, fmtRange } from '@/domain/dates';
import { STATUS_LABEL, STATUS_ORDER, type Entry, type Profile } from '@/domain/types';
import { actions, notify } from '@/state/store';
import { Icon } from '@/components/ui/icons';

async function copy(label: string, value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
    notify(`${label} disalin`);
  } catch {
    notify('Browser menolak akses papan klip. Blok teksnya lalu salin sendiri.', 'error');
  }
}

function Batas({ entry }: { entry: Entry }) {
  const d = deadlineOf(entry.tglMulai, entry.tglSelesai);
  if (!d || entry.status === 'disetujui' || entry.status === 'diajukan') return null;
  const text =
    d.state === 'bebas' ? 'Kegiatan sebelum 2 Juni 2026 tidak dibatasi 1 tahun, selama buktinya ada.'
    : d.state === 'lewat' ? `Lewat batas 1 tahun sejak ${fmtDate(d.batas)}. Pengajuannya tidak diproses.`
    : `Ajukan sebelum ${fmtDate(d.batas)}, sisa ${d.sisaHari} hari.`;
  return <p className={`st-batas is-${d.state}`}><Icon name={d.state === 'dekat' || d.state === 'lewat' ? 'warn' : 'clock'} size={20} />{text}</p>;
}

export function Status({ entry, profile }: { entry: Entry; profile: Profile }) {
  const signed = ['ditandatangani', 'diajukan', 'disetujui'].includes(entry.status);
  const at = STATUS_ORDER.indexOf(entry.status);
  const rows: Array<[string, string]> = [
    ['NRP', profile.nrp],
    ['Nama kegiatan', entry.nama],
    ['Tanggal', fmtRange(entry.tglMulai, entry.tglSelesai)],
    ['Lokasi', entry.lokasi],
    ['Penyelenggara', entry.penyelenggara],
    ...(entry.tingkat ? ([['Tingkat', entry.tingkat]] as Array<[string, string]>) : []),
    ...(entry.peran ? ([['Peran', entry.peran]] as Array<[string, string]>) : []),
  ];
  return (
    <>
      <div role="radiogroup" aria-label="Status pengajuan" className="st">
        {STATUS_ORDER.map((s, i) => (
          <button key={s} type="button" role="radio" aria-checked={entry.status === s} data-lewat={(entry.status !== 'ditolak' && i < at) || undefined} onClick={() => actions.updateEntry(entry.id, { status: s })}>{STATUS_LABEL[s]}</button>
        ))}
      </div>
      <Batas entry={entry} />
      {signed && (
        <div className="st-salin">
          <p>Unggah formulir bertanda tangan dan buktinya di <a className="link" href={LINK.daftar} target="_blank" rel="noreferrer">pens.id/skem-daftar</a>. Klik untuk menyalin isiannya.</p>
          <ul>{rows.map(([k, v]) => <li key={k}><button type="button" disabled={!v} aria-label={`Salin ${k}`} onClick={() => void copy(k, v)}><span>{k}<b>{v || 'Kosong'}</b></span><Icon name="copy" size={19} /></button></li>)}</ul>
        </div>
      )}
      <div className="field"><label htmlFor="e-catatan">Catatan pribadi</label><textarea id="e-catatan" className="input" rows={2} placeholder="Tidak dicetak di formulir" value={entry.catatan} onChange={(e) => actions.updateEntry(entry.id, { catatan: e.target.value })} /></div>
    </>
  );
}
