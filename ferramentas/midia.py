#!/usr/bin/env python3
"""Busca e prepara trechos REAIS de licença livre para os virais.
Uso (de qualquer pasta):
  midia.py nasa  "lightning"              lista vídeos NASA (domínio público)
  midia.py ia    "lightning"              lista vídeos do Internet Archive (só domínio público/CC0)
  midia.py pexels-busca "lightning storm" lista Pexels (precisa PEXELS_API_KEY, grátis)
  midia.py baixa <fonte> <id> <pasta/>    baixa o original (nasa|ia|pexels) e anota o crédito
  midia.py prep <entrada> <saida.mp4> <ini_s> <dur_s> [full|dark]   corta, 1080x1920, 30 fps, sem áudio
  midia.py quadros <video.mp4> <saida.png>  folha de contato para ver antes de usar
O crédito vai para <pasta>/creditos.json (usado na legenda/informacoes)."""
import sys, os, json, subprocess, urllib.request, urllib.parse
UA={'User-Agent':'Mozilla/5.0'}
def get(url,hd=None):
    req=urllib.request.Request(url,headers={**UA,**(hd or {})}); return urllib.request.urlopen(req,timeout=60).read()
def jget(url,hd=None): return json.loads(get(url,hd))
def dl(url,out):
    subprocess.run(['curl','-sSL','--fail','-A','Mozilla/5.0','-o',out,url],check=True)
def nasa_search(q):
    d=jget('https://images-api.nasa.gov/search?media_type=video&q='+urllib.parse.quote(q))['collection']['items']
    for it in d[:15]:
        x=it['data'][0]; print('nasa',x['nasa_id'],'|',x['title'][:70],'|',x.get('center',''),x.get('date_created','')[:10])
def nasa_file(i):
    files=jget('https://images-api.nasa.gov/asset/'+urllib.parse.quote(i))['collection']['items']
    mp4=[f['href'] for f in files if f['href'].lower().endswith('.mp4')]
    pick=[u for u in mp4 if '~large' in u or '~medium' in u] or mp4; pick.sort(key=lambda u:('~orig' in u,'~large' in u),reverse=True)
    meta=jget('https://images-api.nasa.gov/search?nasa_id='+urllib.parse.quote(i))['collection']['items'][0]['data'][0]
    return urllib.parse.quote(pick[0],safe=':/~?=&%'), dict(fonte='NASA',id=i,titulo=meta['title'],licenca='Domínio público (NASA)',url='https://images.nasa.gov/details/'+i)
def ia_search(q):
    qq=f'({q}) AND mediatype:movies AND (licenseurl:*publicdomain* OR collection:prelinger OR collection:nasa)'
    d=jget('https://archive.org/advancedsearch.php?output=json&rows=15&fl[]=identifier&fl[]=title&fl[]=licenseurl&q='+urllib.parse.quote(qq))['response']['docs']
    for x in d: print('ia',x['identifier'],'|',x.get('title','')[:70],'|',x.get('licenseurl','prelinger/NASA'))
def ia_file(i):
    m=jget('https://archive.org/metadata/'+i); fs=[f for f in m['files'] if f['name'].lower().endswith(('.mp4','.mpeg4'))]
    fs.sort(key=lambda f:int(f.get('size',0))); f=[x for x in fs if int(x.get('size',0))>3e5][:1] or fs[:1]
    return 'https://archive.org/download/%s/%s'%(i,urllib.parse.quote(f[0]['name'])), dict(fonte='Internet Archive',id=i,titulo=m['metadata'].get('title',i),licenca=m['metadata'].get('licenseurl','domínio público (coleção)'),url='https://archive.org/details/'+i)
def pexels_search(q):
    k=os.environ.get('PEXELS_API_KEY')
    if not k: sys.exit('Defina PEXELS_API_KEY (grátis em pexels.com/api). Sem chave: ache o id por busca na web ("pexels <tema> video") e use: baixa pexels <id>.')
    d=jget('https://api.pexels.com/videos/search?orientation=portrait&per_page=15&query='+urllib.parse.quote(q),{'Authorization':k})['videos']
    for v in d: print('pexels',v['id'],'|',v['duration'],'s |',v['user']['name'],'|',v['url'])
def pexels_file(i):
    k=os.environ.get('PEXELS_API_KEY')
    if k:
        v=jget('https://api.pexels.com/videos/videos/'+i,{'Authorization':k}); fs=[f for f in v['video_files'] if f['file_type']=='video/mp4']
        fs.sort(key=lambda f:abs((f.get('height') or 0)-1920)); return fs[0]['link'], dict(fonte='Pexels',id=i,titulo=v['url'],licenca='Licença Pexels (livre, sem atribuição)',autor=v['user']['name'],url=v['url'])
    for n in ('hd_1080_1920_30fps','hd_1080_1920_25fps','hd_1080_1920_24fps','hd_1920_1080_30fps','hd_1920_1080_25fps','hd_1920_1080_24fps','uhd_2560_1440_25fps','sd_960_540_25fps'):
        u='https://videos.pexels.com/video-files/%s/%s-%s.mp4'%(i,i,n)
        r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code} %{size_download}','-r','0-1023','-A','Mozilla/5.0',u],capture_output=True,text=True).stdout.split()
        if r and r[0] in('200','206') and int(r[1])>500: return u, dict(fonte='Pexels',id=i,titulo='pexels video '+i,licenca='Licença Pexels (livre, sem atribuição)',url='https://www.pexels.com/video/'+i+'/')
    sys.exit('arquivo Pexels %s não encontrado; pegue o link videos.pexels.com/video-files/... na busca web'%i)
def baixa(src,i,pasta):
    os.makedirs(pasta,exist_ok=True)
    url,meta={'nasa':nasa_file,'ia':ia_file,'pexels':pexels_file}[src](i)
    out=os.path.join(pasta,f'{src}_{i}.mp4'); dl(url,out); meta['arquivo']=out
    cj=os.path.join(pasta,'creditos.json'); c=json.load(open(cj)) if os.path.exists(cj) else {}
    c[os.path.basename(out)]=meta; json.dump(c,open(cj,'w'),ensure_ascii=False,indent=1); print('ok',out,meta['licenca'])
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def prep(src,out,ss,d,mode='full'):
    vf='scale=-2:1920,crop=1080:1920' if mode!='fit' else 'scale=1080:-2,pad=1080:1920:0:(1920-ih)/2'
    vf+=',eq=saturation=1.05,fps=30,format=yuv420p'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(ss),'-t',str(d),'-i',src,'-an','-vf',vf,'-c:v','libx264','-crf','20',out],check=True); print('ok',out,'%.1fs'%dur(out))
def quadros(v,out):
    d=dur(v); subprocess.run(['ffmpeg','-loglevel','error','-y','-i',v,'-vf',f'fps=6/{d:.2f},scale=270:-2,tile=6x1','-frames:v','1',out],check=True); print('ok',out,'%.1fs'%d)
if __name__=='__main__':
    a=sys.argv[1:]
    if not a: print(__doc__); sys.exit()
    c=a[0]
    if c=='nasa': nasa_search(a[1])
    elif c=='ia': ia_search(a[1])
    elif c=='pexels-busca': pexels_search(a[1])
    elif c=='baixa': baixa(a[1],a[2],a[3])
    elif c=='prep': prep(*a[1:5],*(a[5:6]))
    elif c=='quadros': quadros(a[1],a[2])
