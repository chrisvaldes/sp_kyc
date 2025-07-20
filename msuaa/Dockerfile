# Étape 1 : Utiliser une image Java 17
FROM openjdk:17-jdk-slim

# Étape 2 : Définir le répertoire de travail
WORKDIR /app

# Étape 3 : Copier le JAR généré (à adapter selon votre build)
COPY target/msuaa-0.0.1-SNAPSHOT.jar app.jar
# Étape 4 : Exposer le port de l'application
EXPOSE 8002

# Étape 5 : Définir les variables d'environnement par défaut
ENV DB_HOST=localhost \
    DB_USER=root \
    DB_PASSWORD=michelle \
    REGISTRY_HOST=localhost \
    SPRING_MAIL_HOST=localhost \
    SPRING_MAIL_PORT=1025

# Étape 6 : Commande de démarrage
ENTRYPOINT ["java", "-jar", "app.jar"]
