#!/usr/bin/env python3
"""Turn a source into located text the pack author can cite.

Writes packs/<pack>/local/<source-id>/ (git-ignored):
  text.md      one "## <location>" heading per slide, page or transcript minute
  slides/      slide-NN.jpg images (slides only)

Usage:
  extract.py slides <pack> <source-id> <file.pptx|file.pdf>
  extract.py doc    <pack> <source-id> <file.docx|file.pdf|file.txt|file.md>
  extract.py video  <pack> <source-id> <youtube-url | media file> [--lang en|tl|auto]

Tools: libreoffice (pptx/docx -> pdf), pdftotext, pdftoppm, yt-dlp, and for
videos without captions `uv run --with faster-whisper` (downloads a model once).
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]


def out_dir(pack: str, source_id: str) -> Path:
    d = REPO / 'packs' / pack / 'local' / source_id
    d.mkdir(parents=True, exist_ok=True)
    return d


def run(*cmd: str, **kw) -> subprocess.CompletedProcess:
    p = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if p.returncode:
        sys.exit(f'{cmd[0]} failed:\n{p.stderr[-2000:]}')
    return p


def to_pdf(src: Path, tmp: Path) -> Path:
    if src.suffix.lower() == '.pdf':
        return src
    run('soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(tmp), str(src))
    pdf = tmp / (src.stem + '.pdf')
    if not pdf.exists():
        sys.exit(f'libreoffice did not produce {pdf}')
    return pdf


def render(pdf: Path, img: Path, prefix: str) -> None:
    """One JPEG per page as <prefix>-NN.jpg."""
    shutil.rmtree(img, ignore_errors=True)
    img.mkdir()
    run('pdftoppm', '-jpeg', '-jpegopt', 'quality=82', '-scale-to', '1600', str(pdf), str(img / prefix))
    # pdftoppm pads numbers to the page count's width; normalise to NN
    for f in img.glob(f'{prefix}-*.jpg'):
        f.rename(img / f'{prefix}-{int(f.stem.split("-")[-1]):02d}.jpg')


def pdf_pages(pdf: Path) -> list[str]:
    text = run('pdftotext', '-layout', str(pdf), '-').stdout
    pages = text.split('\f')
    if pages and not pages[-1].strip():
        pages.pop()
    return [re.sub(r'[ \t]+\n', '\n', p).strip() for p in pages]


def write_pages(d: Path, label: str, pages: list[str], title: str) -> None:
    body = [f'# {title}\n', f'Located text, one section per {label.lower()}. Cite as `#<number>`.\n']
    for i, p in enumerate(pages, 1):
        body.append(f'## {label} {i}\n\n{p or "(no text on this " + label.lower() + ")"}\n')
    (d / 'text.md').write_text('\n'.join(body))


def slides(pack: str, sid: str, file: str) -> None:
    src = Path(file).expanduser().resolve()
    d = out_dir(pack, sid)
    with tempfile.TemporaryDirectory() as t:
        pdf = to_pdf(src, Path(t))
        pages = pdf_pages(pdf)
        write_pages(d, 'Slide', pages, src.stem)
        render(pdf, d / 'slides', 'slide')
    print(f'{len(pages)} slides -> {d}/text.md and {d}/slides/')


def doc(pack: str, sid: str, file: str) -> None:
    src = Path(file).expanduser().resolve()
    d = out_dir(pack, sid)
    if src.suffix.lower() in {'.txt', '.md'}:
        text = src.read_text()
        # No pages: split on headings, cite as "#<heading text>".
        (d / 'text.md').write_text(f'# {src.stem}\n\nNo page numbers. Cite as `#<section heading>`.\n\n{text}')
        print(f'text -> {d}/text.md')
        return
    with tempfile.TemporaryDirectory() as t:
        pdf = to_pdf(src, Path(t))
        pages = pdf_pages(pdf)
        render(pdf, d / 'pages', 'page')
    write_pages(d, 'Page', pages, src.stem)
    print(f'{len(pages)} pages -> {d}/text.md and {d}/pages/ (figures are only in the images)')


def fmt(sec: float) -> str:
    s = int(sec)
    return f'{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}' if s >= 3600 else f'{s // 60:02d}:{s % 60:02d}'


def vtt_cues(path: Path) -> list[tuple[float, str]]:
    # Auto-captions roll: each cue repeats the previous line, and the same
    # line can appear in several cues. Emit each line once, at its first cue.
    cues: list[tuple[float, str]] = []
    recent: list[str] = []
    for b in path.read_text().split('\n\n'):
        m = re.search(r'(\d+):(\d+):(\d+)\.\d+ -->', b)
        if not m:
            continue
        start = int(m[1]) * 3600 + int(m[2]) * 60 + int(m[3])
        for line in b.splitlines()[1:]:
            text = re.sub(r'<[^>]+>', '', line).strip()
            if not text or '-->' in text or text in recent:
                continue
            cues.append((start, text))
            recent = (recent + [text])[-4:]
    return cues


def whisper_cues(media: Path, lang: str) -> list[tuple[float, str]]:
    # Decode with ffmpeg and hand faster-whisper raw samples: its own PyAV
    # decoder breaks on some PyAV versions.
    code = (
        'import json,subprocess,sys\nimport numpy as np\nfrom faster_whisper import WhisperModel\n'
        'raw=subprocess.run(["ffmpeg","-nostdin","-i",sys.argv[1],"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True,check=True).stdout\n'
        'audio=np.frombuffer(raw,np.float32)\n'
        'm=WhisperModel("small",compute_type="int8")\n'
        'lang=None if sys.argv[2]=="auto" else sys.argv[2]\n'
        'segs,_=m.transcribe(audio,language=lang,vad_filter=True)\n'
        'print(json.dumps([[s.start,s.text.strip()] for s in segs]))\n'
    )
    out = run('uv', 'run', '--quiet', '--with', 'faster-whisper', 'python', '-c', code, str(media), lang).stdout
    return [(float(a), b) for a, b in json.loads(out)]


def video(pack: str, sid: str, target: str, lang: str = 'en') -> None:
    d = out_dir(pack, sid)
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        cues: list[tuple[float, str]] = []
        title = target
        if re.match(r'https?://', target):
            meta = json.loads(run('yt-dlp', '-J', '--no-warnings', target).stdout)
            title = meta.get('title', target)
            subs = ['--write-subs', '--write-auto-subs', '--sub-langs', f'{lang}.*,{lang}', '--sub-format', 'vtt']
            subprocess.run(['yt-dlp', '--skip-download', *subs, '-o', str(tmp / 'v'), target], capture_output=True)
            vtts = sorted(tmp.glob('*.vtt'), key=lambda p: ('orig' not in p.name, p.name))
            if vtts:
                cues = vtt_cues(vtts[0])
            else:
                print('No captions; transcribing locally with faster-whisper (slow).')
                run('yt-dlp', '-x', '--audio-format', 'm4a', '-o', str(tmp / 'a.%(ext)s'), target)
                cues = whisper_cues(next(tmp.glob('a.*')), lang)
        else:
            media = Path(target).expanduser().resolve()
            title = media.stem
            cues = whisper_cues(media, lang)
    if not cues:
        sys.exit('No transcript text found.')
    # Group into ~1 minute sections so citations stay precise but readable.
    sections: list[tuple[float, list[str]]] = []
    for start, text in cues:
        if not sections or start - sections[-1][0] >= 60:
            sections.append((start, []))
        sections[-1][1].append(f'[{fmt(start)}] {text}')
    body = [f'# {title}\n', f'Source: {target}\n', 'Transcript (paraphrase it; never publish it). Cite a line as `#<mm:ss>`.\n']
    for start, lines in sections:
        body.append(f'## {fmt(start)}\n\n' + '\n'.join(lines) + '\n')
    (d / 'text.md').write_text('\n'.join(body))
    print(f'{len(cues)} caption lines in {len(sections)} sections -> {d}/text.md')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    lang = sys.argv[sys.argv.index('--lang') + 1] if '--lang' in sys.argv else 'en'
    if lang in args:
        args.remove(lang)
    if len(args) != 4 or args[0] not in {'slides', 'doc', 'video'}:
        sys.exit(__doc__)
    kind, pack, sid, target = args
    {'slides': slides, 'doc': doc}.get(kind, lambda p, s, f: video(p, s, f, lang))(pack, sid, target)
