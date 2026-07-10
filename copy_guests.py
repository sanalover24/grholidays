import os
import shutil

src = r"C:\Users\Utente\Downloads\grholiday\guests pictures with driver"
dest = r"C:\Users\Utente\Downloads\grholiday\public\guests"

os.makedirs(dest, exist_ok=True)
files = [f for f in os.listdir(src) if f.endswith('.jpeg') or f.endswith('.jpg')]

for i, file in enumerate(files, start=1):
    src_file = os.path.join(src, file)
    dest_file = os.path.join(dest, f"guest-{i}.jpeg")
    shutil.copy2(src_file, dest_file)
    print(f"Copied {file} to guest-{i}.jpeg")
