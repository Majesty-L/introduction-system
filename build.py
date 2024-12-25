#打包
from pathlib import Path 
import time
import os
print('\n开始打包')
dir = Path(os.getcwd()+'\\dist')
dir_old = Path(os.getcwd()+'\\dist-old')
now_time = time.strftime('%Y-%m-%d(%H-%M)', time.localtime())
new_name = 'dist-old-'+now_time
#存在dist-old 改名
if dir_old.exists():
  os.rename('dist-old', new_name)
#存在dist 改名
if dir.exists() and dir.is_dir():
  os.rename('dist', 'dist-old')
  a = os.system('npm run build')
  if a == 0:
    print('打包成功')
    os.system('python compare.py')
