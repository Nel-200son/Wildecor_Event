import os
import subprocess
import sys

def install_pillow():
    try:
        from PIL import Image
    except ImportError:
        print("Installation de la bibliothèque 'Pillow' requise pour la conversion...")
        try:
            subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow"])
            print("Bibliothèque 'Pillow' installée avec succès.")
        except Exception as e:
            print(f"Erreur d'installation de Pillow : {e}")
            sys.exit(1)

def convert_to_webp(folder_path):
    from PIL import Image
    
    if not os.path.exists(folder_path):
        print(f"Le dossier '{folder_path}' n'existe pas.")
        return
        
    files = os.listdir(folder_path)
    supported_extensions = ('.jpg', '.jpeg', '.png')
    
    converted_count = 0
    
    for filename in files:
        if filename.lower().endswith(supported_extensions):
            file_path = os.path.join(folder_path, filename)
            base_name = os.path.splitext(filename)[0]
            output_filename = f"{base_name}.webp"
            output_path = os.path.join(folder_path, output_filename)
            
            try:
                print(f"Conversion de {filename} en {output_filename}...")
                with Image.open(file_path) as img:
                    img.save(output_path, 'WEBP', quality=95)
                
                # Delete the original file to keep only webp
                os.remove(file_path)
                print(f"Fichier original {filename} supprimé.")
                converted_count += 1
            except Exception as e:
                print(f"Erreur lors de la conversion de {filename} : {e}")
                
    print(f"\nTerminé ! {converted_count} images ont été converties en format WebP.")

if __name__ == "__main__":
    install_pillow()
    images_dir = os.path.join("public", "images")
    convert_to_webp(images_dir)
