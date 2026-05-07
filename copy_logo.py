import shutil, os
src = r'c:\Users\mudau\AppData\Local\Temp\zencoder\pasted\files\image-20260505191524-7gc3w7..png'
dst = r'c:\Users\mudau\Desktop\kindleah-premium-website\assets\logo.png'
shutil.copy2(src, dst)
print('Copied. Size:', os.path.getsize(dst), 'bytes')
