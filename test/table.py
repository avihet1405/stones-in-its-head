import glob,os,re,statistics as st
HERE=os.path.dirname(os.path.abspath(__file__))
R={}
for k in('first','once','full','back'):
    L=[l for f in sorted(glob.glob(f'{HERE}/out/{k}*.txt')) for l in open(f) if l.startswith('beach')]
    h=[int(l.split()[2]) for l in L]; f=sum(' fell ' in l for l in L); mm=[int(m) for l in L for m in re.findall(r'\((\d+)mm',l)]
    R[k]=(len(h),st.mean(h),sum(x>=5 for x in h),f,max(h),st.median(mm) if mm else 0,sorted(mm)[int(.95*len(mm))] if mm else 0); print(k,R[k])
