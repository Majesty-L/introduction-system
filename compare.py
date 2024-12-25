# -*-coding:utf-8-*-    
  
#===============================================================================  
# 目录对比工具(包含子目录 )，并列出
# 1、A比B多了哪些文件  
# 2、B比A多了哪些文件  
# 3、二者相同的文件: md5比较
#===============================================================================  
  
import os
import time
import difflib
import hashlib
from shutil import copy


def getFileMd5(filename):
    if not os.path.isfile(filename):
        print('file not exist: ' + filename)
        return
    myhash = hashlib.md5()
    f = open(filename,'rb')
    while True:
        b = f.read(8096)
        if not b :
            break
        myhash.update(b)
    f.close()
    return myhash.hexdigest()


def getAllFiles(path):
    flist=[]
    for root, dirs , fs in os.walk(path):
        for f in fs:
            f_fullpath = os.path.join(root, f)
            f_relativepath = f_fullpath[len(path):]
            flist.append(f_relativepath)
    return flist

def dirCompare(apath,bpath):
    afiles = getAllFiles(apath)
    bfiles = getAllFiles(bpath)

    setA = set(afiles)
    setB = set(bfiles)

    commonfiles = setA & setB  # 处理共有文件
    difFile = []
    for f in sorted(commonfiles):
        amd=getFileMd5(apath+'\\'+f)
        bmd=getFileMd5(bpath+'\\'+f)
        if amd != bmd:  
            difFile.append(f)

    # 处理仅出现在dist目录中的文件
    onlyFiles = setA ^ setB
    onlyInB = []
    for of in onlyFiles:
        if of in afiles:
            difFile.append(of)
        elif of in bfiles:
            onlyInB.append(of)
            
    if len(difFile) > 0:
        print ('-' * 20,"dif file: %s" %(len(difFile)), '-' * 20)
        newPath = os.getcwd()+'\distAdd'
        isExists=os.path.exists(newPath)
        if not isExists:
            # 创建不同文件存放的目录
            os.makedirs(newPath)
        for of in sorted(difFile):
            print (aPath+of+'---------'+newPath+of)
            of2 = of[0:of.rfind('\\')]
            if  not os.path.exists(newPath+of2):
                os.makedirs(newPath+of2)
            copy(aPath+of,newPath+of)
            
    if len(onlyInB) > 0:
        print ('-' * 20,"only in ", bpath, '-' * 20)
        f = open('distDel.txt','w+')
        for of in sorted(onlyInB):
            f.write(of+'\n')        
        f.close()
        
if __name__ == '__main__':
    aPath = os.getcwd()+'\\dist'
    bPath = os.getcwd()+'\\dist-old'
    dirCompare(aPath, bPath)
    print("\ndone!")
