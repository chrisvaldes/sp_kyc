1. Pré-requis système

Assure-toi que les dépendances suivantes sont installées :

- Python 3.x + Pip ( pour la version de python 3.10 de préférence)

python --version
pip --version

2. Installer les dépendances Python

Crée un fichier requirements.txt (pour démarrer l'installation des dépendances du projet) puis lancez la commande suivante pour installer :

pip install -r requirements.txt

 
⚠️ Si tu es sur Windows, ajoute aussi :

pip install pydantic==1.10.13

✅ 3. Installer Tesseract OCR
Sous Windows : cas en local

Télécharge Tesseract ici : https://github.com/tesseract-ocr/tesseract/wiki

Installe-le, puis note bien le chemin d'installation (souvent C:\Program Files\Tesseract-OCR\tesseract.exe)


Mets à jour ce chemin dans ton script ici :

pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

 
4. Télécharger les fichiers nécessaires

Assure-toi d’avoir ces fichiers dans le dossier du projet :
Fichier	Description
main1.py	Le script FastAPI qui est le code source principale. c'est lui qu'on démarre
card_classifier.pth	Le modèle de classification entraîné
deploy.prototxt	Pour la détection de visages (fichier Caffe)
res10_300x300_ssd_iter_140000.caffemodel	Modèle pré-entraîné pour visage

🔎 Si tu ne les as pas :

    Tu peux télécharger les fichiers deploy.prototxt et .caffemodel ici : https://github.com/opencv/opencv/tree/master/samples/dnn/face_detector

5. Démarrer le microservice

Dans le terminal, exécute :

uvicorn main1:app --port 8000 --reload

📌 Cela démarre le service à l’adresse : http://localhost:8000
6. Tester avec Swagger

Accède à :

http://localhost:8000/docs

Tu verras l'interface Swagger auto-générée par FastAPI.
Tu peux tester le endpoint /verification-globale/ directement depuis là.
 
