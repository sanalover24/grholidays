from PIL import Image

def remove_bg(input_path, output_path, tolerance=240):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Check if pixel is close to white
        if item[0] > tolerance and item[1] > tolerance and item[2] > tolerance:
            # Fully transparent
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

remove_bg("c:/Users/Utente/Downloads/grholiday/public/grholidays.jpeg", "c:/Users/Utente/Downloads/grholiday/public/grholidays_transparent.png")
