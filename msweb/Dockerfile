# Étape 1 : Utiliser une image de base Java
FROM openjdk:17-jdk-slim AS build

# Étape 2 : Définir le répertoire de travail
WORKDIR /app

# Étape 3 : Copier le fichier JAR de l'application
COPY target/msweb-0.0.1-SNAPSHOT.jar app.jar

# Étape 4 : Définir une variable d'environnement pour le registre
ENV REGISTRY_HOST=msresgistry

# Étape 5 : Exposer le port sur lequel l'application écoute
EXPOSE 8080

# Étape 6 : Commande pour exécuter l'application
ENTRYPOINT ["java", "-jar", "app.jar"]
