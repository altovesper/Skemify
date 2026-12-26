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
    notify('Browser menolak akses clipboard', 'error');
  }
}

function DeadlineNote({ entry }: { entry: Entry }) {
  const d = deadlineOf(entry.tglMulai, entry.tglSelesai);
  if (!d || entry.status === 'disetujui' || entry.status === 'diajukan') return null;
  const tone = { aman: '', bebas: '', dekat: 'font-semibold', lewat: 'font-semibold text-[#a5271a]' }[d.state];
  const text =
    d.state === 'bebas'
      ? 'Kegiatan sebelum 2 Juni 2026 tidak dibatasi 1 tahun (ketentuan peralihan), selama bukti tersedia.'
      : d.state === 'lewat'
        ? `Lewat batas 1 tahun (${fmtDate(d.batas)}). Pengajuan setelah batas ini tidak diproses dan tidak dihitung sebagai nilai SKEM.`
        : `Batas pengajuan ${fmtDate(d.batas)}, sisa ${d.sisaHari} hari.`;
  return (
    <p className={`flex items-start gap-2 text-[14.5px] leading-normal ${tone}`}>
      <Icon name={d.state === 'aman' || d.state === 'bebas' ? 'clock' : 'warn'} size={17} className="mt-0.5" />
      {text}
    </p>
  );
}

export function StatusPanel({ entry, profile }: { entry: Entry; profile: Profile }) {
  const afterSign = ['ditandatangani', 'diajukan', 'disetujui'].includes(entry.status);
  const rows: Array<[string, string]> = [
    ['NRP', profile.nrp],
    ['Nama kegiatan', entry.nama],
    ['Tanggal', fmtRange(entry.tglMulai, entry.tglSelesai)],
    ['Lokasi / platform', entry.lokasi],
    ['Penyelenggara', entry.penyelenggara],
    ...(entry.tingkat ? ([['Tingkat kegiatan', entry.tingkat]] as Array<[string, string]>) : []),
    ...(entry.peran ? ([['Peran dalam kegiatan', entry.peran]] as Array<[string, string]>) : []),
  ];

  return (
    <section className="pad pad-next">
      <h3>Sudah sampai mana?</h3>
      <div role="radiogroup" aria-label="Status pengajuan" className="steps">
        {STATUS_ORDER.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={entry.status === s} onClick={() => actions.updateEntry(entry.id, { status: s })}>{STATUS_LABEL[s]}</button>
        ))}
      </div>
      <DeadlineNote entry={entry} />

      {afterSign && (
        <div className="mt-3 text-[14.5px] leading-normal">
          <p>
            Unggah formulir yang sudah ditandatangani beserta buktinya di{' '}
            <a className="font-semibold underline underline-offset-3" href={LINK.daftar} target="_blank" rel="noreferrer">pens.id/skem-daftar</a>. Isian yang diminta di sana bisa disalin dari sini.
          </p>
          <ul className="mt-2">
            {rows.map(([k, v]) => (
              <li key={k}>
                <button type="button" disabled={!v} aria-label={`Salin ${k}`} onClick={() => void copy(k, v)} className="mt-1 flex min-h-11 w-full cursor-pointer items-center gap-3 bg-[#eaf6ee] px-3 py-1 text-left hover:bg-white disabled:cursor-default">
                  <span className="min-w-0 flex-1"><span className="block text-[13.5px]">{k}</span><b className="block truncate font-semibold">{v || 'Kosong'}</b></span>
                  <Icon name="copy" size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <label className="mt-4 flex flex-col gap-1">
        <span className="label">Catatan pribadi</span>
        <textarea className="input min-h-16 resize-y" placeholder="Tidak dicetak di formulir" value={entry.catatan} onChange={(e) => actions.updateEntry(entry.id, { catatan: e.target.value })} />
      </label>
      <div className="pad-tools">
        <button type="button" onClick={() => actions.duplicate(entry.id)}>Duplikat formulir</button>
        <button type="button" onClick={() => void actions.remove([entry.id])}>Hapus formulir</button>
      </div>
    </section>
  );
}
